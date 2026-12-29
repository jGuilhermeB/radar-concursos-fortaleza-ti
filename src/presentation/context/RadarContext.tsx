"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  EducationLevel,
  ExamFilterCriteria,
  ExemptionAlertItem,
  ExamRoleDetail,
  PublicExam,
  RadarMetrics,
  RadarTabId,
  SkillAlertConfig,
  StudyStage,
  UserExamProgress,
} from "@/domain/entities/types";
import type {
  IExamCsvExporter,
  IExamFilterStrategy,
  IExamRepository,
  IExemptionAlertService,
  IRadarMetricsCalculator,
  IRoleOrderingService,
} from "@/domain/interfaces";
import { ExamCsvExporter } from "@/application/services/ExamCsvExporter";
import { ExemptionAlertService } from "@/application/services/ExemptionAlertService";
import { RadarMetricsService } from "@/application/services/RadarMetricsService";
import { RoleOrderingService } from "@/application/services/RoleOrderingService";
import { ExamFilterStrategy } from "@/application/strategies/ExamFilterStrategy";
import { SEED_EXAMS } from "@/infrastructure/data/seedExams";
import { SEED_SKILL_CONFIG } from "@/infrastructure/data/seedSkillConfig";
import {
  buildSeedProgressMap,
  LocalStorageExamProgressRepository,
} from "@/infrastructure/repositories/LocalStorageExamProgressRepository";

export interface RadarDependencies {
  repository: IExamRepository;
  filterStrategy: IExamFilterStrategy;
  exemptionAlertService: IExemptionAlertService;
  metricsCalculator: IRadarMetricsCalculator;
  roleOrderingService: IRoleOrderingService;
  csvExporter: IExamCsvExporter;
}

interface RadarContextValue {
  exams: PublicExam[];
  filteredExams: PublicExam[];
  openEditals: PublicExam[];
  exemptionAlerts: ExemptionAlertItem[];
  metrics: RadarMetrics;
  skillConfig: SkillAlertConfig;
  progressMap: Record<string, UserExamProgress>;
  activeTab: RadarTabId;
  setActiveTab: React.Dispatch<React.SetStateAction<RadarTabId>>;
  selectedExamId: string;
  setSelectedExamId: React.Dispatch<React.SetStateAction<string>>;
  selectedExam: PublicExam;
  filters: ExamFilterCriteria;
  setFilters: React.Dispatch<React.SetStateAction<ExamFilterCriteria>>;
  openExamDetail: (examId: string) => void;
  navigateExam: (direction: "prev" | "next") => void;
  applyQuickFilterAndGoToRadar: (
    partial: Partial<ExamFilterCriteria>
  ) => void;
  resetFilters: () => void;
  sortRolesAscending: (roles: ExamRoleDetail[]) => ExamRoleDetail[];
  filterRolesByEducation: (
    roles: ExamRoleDetail[],
    level: EducationLevel | "ALL"
  ) => ExamRoleDetail[];
  toggleFavorite: (examId: string) => void;
  toggleExemptionMonitoring: (examId: string) => void;
  updateStudyStage: (examId: string, stage: StudyStage) => void;
  toggleChecklistItem: (examId: string, itemId: string) => void;
  updateNotes: (examId: string, notes: string) => void;
  resetProgress: () => void;
  exportCsv: (subset?: PublicExam[]) => void;
}

const DEFAULT_FILTERS: ExamFilterCriteria = {
  search: "",
  status: "ALL",
  educationLevel: "ALL",
  sphere: "ALL",
  onlyOpenExemptions: false,
  onlyFortalezaStrict: true,
  sortBy: "priority",
};

const RadarContext = createContext<RadarContextValue | null>(null);

function createDefaultDependencies(): RadarDependencies {
  const exemptionAlertService = new ExemptionAlertService();
  return {
    repository: new LocalStorageExamProgressRepository(SEED_EXAMS),
    filterStrategy: new ExamFilterStrategy(),
    exemptionAlertService,
    metricsCalculator: new RadarMetricsService(exemptionAlertService),
    roleOrderingService: new RoleOrderingService(),
    csvExporter: new ExamCsvExporter(),
  };
}

export function RadarProvider({
  children,
  dependencies,
}: {
  children: React.ReactNode;
  dependencies?: Partial<RadarDependencies>;
}) {
  const deps = useMemo<RadarDependencies>(
    () => ({
      ...createDefaultDependencies(),
      ...dependencies,
    }),
    [dependencies]
  );

  const exams = useMemo(() => deps.repository.getExams(), [deps.repository]);

  const [progressMap, setProgressMap] = useState<
    Record<string, UserExamProgress>
  >(() => buildSeedProgressMap(SEED_EXAMS));

  const [activeTab, setActiveTab] = useState<RadarTabId>("radar");
  const [selectedExamId, setSelectedExamId] = useState<string>(
    SEED_EXAMS[1]?.id ?? SEED_EXAMS[0]?.id ?? "bacen-auditor"
  );
  const [filters, setFilters] = useState<ExamFilterCriteria>(DEFAULT_FILTERS);

  useEffect(() => {
    setProgressMap(deps.repository.getAllProgress());
  }, [deps.repository]);

  const filteredExams = useMemo(
    () => deps.filterStrategy.filter(exams, filters),
    [deps.filterStrategy, exams, filters]
  );

  const openEditals = useMemo(
    () => exams.filter((exam) => exam.status === "Edital Aberto"),
    [exams]
  );

  const exemptionAlerts = useMemo(
    () => deps.exemptionAlertService.getActiveAndImminentAlerts(exams),
    [deps.exemptionAlertService, exams]
  );

  const metrics = useMemo(
    () => deps.metricsCalculator.calculate(exams, progressMap),
    [deps.metricsCalculator, exams, progressMap]
  );

  const selectedExam = useMemo(
    () => exams.find((exam) => exam.id === selectedExamId) ?? exams[0],
    [exams, selectedExamId]
  );

  const openExamDetail = (examId: string) => {
    setSelectedExamId(examId);
    setActiveTab("orgao");
  };

  const navigateExam = (direction: "prev" | "next") => {
    if (exams.length === 0) return;
    const currentIndex = exams.findIndex((exam) => exam.id === selectedExamId);
    const safeIndex = currentIndex >= 0 ? currentIndex : 0;
    const nextIndex =
      direction === "next"
        ? (safeIndex + 1) % exams.length
        : (safeIndex - 1 + exams.length) % exams.length;
    setSelectedExamId(exams[nextIndex].id);
  };

  const applyQuickFilterAndGoToRadar = (
    partial: Partial<ExamFilterCriteria>
  ) => {
    setFilters({
      ...DEFAULT_FILTERS,
      ...partial,
      onlyFortalezaStrict: true,
    });
    setActiveTab("radar");
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const sortRolesAscending = (roles: ExamRoleDetail[]) =>
    deps.roleOrderingService.sortRolesAscending(roles);

  const filterRolesByEducation = (
    roles: ExamRoleDetail[],
    level: EducationLevel | "ALL"
  ) => deps.roleOrderingService.filterRolesByEducation(roles, level);

  const toggleFavorite = (examId: string) => {
    setProgressMap(deps.repository.toggleFavorite(examId));
  };

  const toggleExemptionMonitoring = (examId: string) => {
    setProgressMap(deps.repository.toggleExemptionMonitoring(examId));
  };

  const updateStudyStage = (examId: string, stage: StudyStage) => {
    setProgressMap(deps.repository.updateStudyStage(examId, stage));
  };

  const toggleChecklistItem = (examId: string, itemId: string) => {
    setProgressMap(deps.repository.toggleChecklistItem(examId, itemId));
  };

  const updateNotes = (examId: string, notes: string) => {
    setProgressMap(deps.repository.updateNotes(examId, notes));
  };

  const resetProgress = () => {
    setProgressMap(deps.repository.resetProgress());
  };

  const exportCsv = (subset?: PublicExam[]) => {
    deps.csvExporter.export(subset ?? exams, progressMap);
  };

  return (
    <RadarContext.Provider
      value={{
        exams,
        filteredExams,
        openEditals,
        exemptionAlerts,
        metrics,
        skillConfig: SEED_SKILL_CONFIG,
        progressMap,
        activeTab,
        setActiveTab,
        selectedExamId,
        setSelectedExamId,
        selectedExam,
        filters,
        setFilters,
        openExamDetail,
        navigateExam,
        applyQuickFilterAndGoToRadar,
        resetFilters,
        sortRolesAscending,
        filterRolesByEducation,
        toggleFavorite,
        toggleExemptionMonitoring,
        updateStudyStage,
        toggleChecklistItem,
        updateNotes,
        resetProgress,
        exportCsv,
      }}
    >
      {children}
    </RadarContext.Provider>
  );
}

export function useRadar(): RadarContextValue {
  const ctx = useContext(RadarContext);
  if (!ctx) {
    throw new Error("useRadar must be used within RadarProvider");
  }
  return ctx;
}
