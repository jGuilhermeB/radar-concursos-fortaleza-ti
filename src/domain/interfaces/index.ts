import type {
  EducationLevel,
  ExamFilterCriteria,
  ExemptionAlertItem,
  ExamRoleDetail,
  PublicExam,
  RadarMetrics,
  StudyStage,
  UserExamProgress,
} from "../entities/types";

/**
 * Dependency Inversion (D): UI and application services depend exclusively on
 * this repository abstraction rather than browser localStorage directly.
 */
export interface IExamRepository {
  getExams(): PublicExam[];
  getAllProgress(): Record<string, UserExamProgress>;
  saveAllProgress(progressMap: Record<string, UserExamProgress>): void;
  toggleFavorite(examId: string): Record<string, UserExamProgress>;
  toggleExemptionMonitoring(examId: string): Record<string, UserExamProgress>;
  updateStudyStage(
    examId: string,
    stage: StudyStage
  ): Record<string, UserExamProgress>;
  toggleChecklistItem(
    examId: string,
    itemId: string
  ): Record<string, UserExamProgress>;
  updateNotes(examId: string, notes: string): Record<string, UserExamProgress>;
  resetProgress(): Record<string, UserExamProgress>;
}

/**
 * Open/Closed (O) & Strategy Pattern: Filtering and sorting rules can be
 * extended without modifying presentation components.
 */
export interface IExamFilterStrategy {
  filter(exams: PublicExam[], criteria: ExamFilterCriteria): PublicExam[];
}

/**
 * Single Responsibility (S): Dedicated to exemption window triage and alerts.
 */
export interface IExemptionAlertService {
  getActiveAndImminentAlerts(exams: PublicExam[]): ExemptionAlertItem[];
  countActiveOrImminent(exams: PublicExam[]): number;
}

/**
 * Single Responsibility (S): Dynamically computes KPIs and distribution metrics
 * directly from the active exam dataset (never hardcoded totals).
 */
export interface IRadarMetricsCalculator {
  calculate(
    exams: PublicExam[],
    progressMap: Record<string, UserExamProgress>
  ): RadarMetrics;
}

/**
 * Single Responsibility (S): Orders exam roles in ascending numeric order
 * (Perfil 1..4, Cargo 1/3/4) and filters by education level inside the active tab.
 */
export interface IRoleOrderingService {
  sortRolesAscending(roles: ExamRoleDetail[]): ExamRoleDetail[];
  filterRolesByEducation(
    roles: ExamRoleDetail[],
    level: EducationLevel | "ALL"
  ): ExamRoleDetail[];
}

/**
 * Interface Segregation (I): Dedicated CSV export contract for favorites/tracked exams.
 */
export interface IExamCsvExporter {
  export(
    exams: PublicExam[],
    progressMap: Record<string, UserExamProgress>
  ): void;
}
