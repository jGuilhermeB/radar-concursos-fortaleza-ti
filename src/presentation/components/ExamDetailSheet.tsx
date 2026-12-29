"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeftRight,
  Bell,
  Bookmark,
  BookOpen,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  History,
  MapPin,
  ShieldCheck,
  Square,
} from "lucide-react";
import type { EducationLevel, StudyStage } from "@/domain/entities/types";
import { useRadar } from "@/presentation/context/RadarContext";

const STUDY_STAGES: StudyStage[] = [
  "Monitorando",
  "Edital Lido",
  "Isenção Solicitada",
  "Inscrito",
  "Estudando",
];

export function ExamDetailSheet() {
  const {
    exams,
    selectedExam,
    setSelectedExamId,
    navigateExam,
    openExamDetail,
    progressMap,
    toggleFavorite,
    toggleExemptionMonitoring,
    updateStudyStage,
    toggleChecklistItem,
    updateNotes,
    filterRolesByEducation,
  } = useRadar();

  const [roleEducationFilter, setRoleEducationFilter] = useState<
    EducationLevel | "ALL"
  >("ALL");
  const [activeRoleId, setActiveRoleId] = useState<string>("");

  const visibleRoles = useMemo(
    () => filterRolesByEducation(selectedExam.roles, roleEducationFilter),
    [filterRolesByEducation, selectedExam.roles, roleEducationFilter]
  );

  useEffect(() => {
    setRoleEducationFilter("ALL");
  }, [selectedExam.id]);

  useEffect(() => {
    if (visibleRoles.length > 0) {
      const stillExists = visibleRoles.some((r) => r.id === activeRoleId);
      if (!stillExists) {
        setActiveRoleId(visibleRoles[0].id);
      }
    }
  }, [visibleRoles, activeRoleId]);

  const activeRole =
    visibleRoles.find((r) => r.id === activeRoleId) ?? visibleRoles[0];

  const currentIndex = exams.findIndex((e) => e.id === selectedExam.id);
  const progress = progressMap[selectedExam.id];
  const isFav = Boolean(progress?.isFavorite);
  const isMonitoring = Boolean(progress?.isMonitoringExemption);

  const handleEducationSwitch = (targetLevel: EducationLevel | "ALL") => {
    if (
      targetLevel !== "ALL" &&
      selectedExam.crossLinkedExamId &&
      !selectedExam.educationLevels.includes(targetLevel)
    ) {
      openExamDetail(selectedExam.crossLinkedExamId);
      return;
    }
    setRoleEducationFilter(targetLevel);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-2xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigateExam("prev")}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Anterior</span>
            </button>
            <button
              type="button"
              onClick={() => navigateExam("next")}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <span>Próximo</span>
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs text-slate-500">
              Órgão {currentIndex + 1} de {exams.length}
            </span>
          </div>

          <select
            aria-label="Selecionar órgão diretamente"
            value={selectedExam.id}
            onChange={(e) => setSelectedExamId(e.target.value)}
            className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-400 focus:outline-none"
          >
            {exams.map((exam, idx) => (
              <option key={exam.id} value={exam.id}>
                {idx + 1}. {exam.shortName} — {exam.status} ({exam.banca})
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {exams.map((exam) => {
            const isSelected = exam.id === selectedExam.id;
            return (
              <button
                key={exam.id}
                type="button"
                onClick={() => setSelectedExamId(exam.id)}
                className={`shrink-0 rounded-md border px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? "border-blue-300 bg-blue-50 font-semibold text-blue-800"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {exam.shortName}
              </button>
            );
          })}
        </div>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-800">
                {selectedExam.status}
              </span>
              <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700">
                {selectedExam.sphere}
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800">
                <MapPin className="h-3 w-3" />
                {selectedExam.localProvaFortaleza}
              </span>
            </div>

            <h2 className="mt-2.5 text-xl font-bold text-slate-900 sm:text-2xl">
              {selectedExam.organName}
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
              {selectedExam.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={selectedExam.officialEditalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
            >
              <span>{selectedExam.officialEditalLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => toggleFavorite(selectedExam.id)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold cursor-pointer ${
                isFav
                  ? "border-amber-300 bg-amber-50 text-amber-900"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>{isFav ? "Favoritado" : "Favoritar"}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleExemptionMonitoring(selectedExam.id)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold cursor-pointer ${
                isMonitoring
                  ? "border-blue-300 bg-blue-50 text-blue-900"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Bell className="h-3.5 w-3.5" />
              <span>
                {isMonitoring ? "Isenção Monitorada" : "Monitorar Isenção"}
              </span>
            </button>
          </div>
        </div>

        {selectedExam.examShiftAlert && (
          <div className="mt-4 flex items-start gap-2.5 rounded-md border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div>
              <strong>Alerta de Turno de Prova:</strong>{" "}
              {selectedExam.examShiftAlert}
            </div>
          </div>
        )}

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-md border border-slate-200 bg-slate-50/70 p-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Banca ({selectedExam.bancaStatus})
            </span>
            <p className="mt-1 text-sm font-bold text-slate-900">
              {selectedExam.banca}
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50/70 p-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Vagas & Remuneração
            </span>
            <p className="mt-1 font-mono text-sm font-bold text-emerald-800">
              {selectedExam.salaryRangeLabel}
            </p>
            <p className="font-mono text-xs text-slate-600">
              {selectedExam.totalVacanciesLabel}
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50/70 p-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Período de Inscrições
            </span>
            <p className="mt-1 font-mono text-sm font-bold text-slate-900">
              {selectedExam.registrationPeriod}
            </p>
            <p className="font-mono text-xs text-slate-600">
              Prova: {selectedExam.examDate}
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50/70 p-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Lotação Prevista
            </span>
            <p className="mt-1 text-xs font-semibold text-slate-800">
              {selectedExam.lotacao}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Cargos & Escolaridade (Ordem Numérica Crescente)
            </h3>
            <p className="text-xs text-slate-600">
              Abas internas ordenadas numericamente por perfil/cargo. Use a
              barra ao lado para alternar entre Médio / Técnico e Ensino Superior
              sem sair desta aba.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1.5">
            <span className="inline-flex items-center gap-1 px-2 text-xs font-semibold text-slate-700">
              <ArrowLeftRight className="h-3.5 w-3.5 text-blue-700" />
              Alternar Escolaridade nesta Aba:
            </span>
            {(["ALL", "Médio / Técnico", "Ensino Superior"] as const).map(
              (level) => {
                const isActive =
                  level === "ALL"
                    ? roleEducationFilter === "ALL"
                    : roleEducationFilter === level ||
                      (selectedExam.crossLinkedExamId &&
                        selectedExam.educationLevels.includes(level) &&
                        roleEducationFilter === "ALL" &&
                        selectedExam.educationLevels.length === 1);

                const canSwitchViaCrossLink =
                  level !== "ALL" &&
                  Boolean(selectedExam.crossLinkedExamId) &&
                  !selectedExam.educationLevels.includes(level);

                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => handleEducationSwitch(level)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "border-blue-300 bg-blue-50 text-blue-800 shadow-2xs"
                        : canSwitchViaCrossLink
                          ? "border-emerald-200 bg-white text-emerald-800 hover:bg-emerald-50"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {level === "ALL" ? "Todos os Níveis" : level}
                    {canSwitchViaCrossLink ? " ⇄" : ""}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {selectedExam.crossLinkedExamId && selectedExam.crossLinkedExamLabel && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs text-blue-900">
            <span>
              <strong>Vínculo Cruzado de Edital:</strong> Este órgão possui
              edital separado para o outro nível de escolaridade.
            </span>
            <button
              type="button"
              onClick={() => openExamDetail(selectedExam.crossLinkedExamId!)}
              className="inline-flex items-center gap-1 rounded border border-blue-300 bg-white px-2.5 py-1 font-semibold text-blue-800 hover:bg-blue-50 cursor-pointer"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              <span>Ir para {selectedExam.crossLinkedExamLabel}</span>
            </button>
          </div>
        )}

        {visibleRoles.length === 0 ? (
          <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
            Este certame contempla apenas{" "}
            <strong>{selectedExam.educationLevels.join(" / ")}</strong>. Clique
            em <strong>Todos os Níveis</strong> acima para visualizar os cargos
            deste órgão.
          </div>
        ) : (
          <>
            <div className="mt-4 flex flex-wrap gap-2">
              {visibleRoles.map((role) => {
                const isRoleActive = activeRole?.id === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setActiveRoleId(role.id)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isRoleActive
                        ? "border-blue-300 bg-blue-50 text-blue-900"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {role.codeLabel} · {role.educationLevel}
                  </button>
                );
              })}
            </div>

            {activeRole && (
              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/50 p-4">
                <div className="flex flex-col gap-2 border-b border-slate-200 pb-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-mono text-xs font-semibold text-blue-800">
                      {activeRole.codeLabel} · {activeRole.educationLevel}
                    </span>
                    <h4 className="text-base font-bold text-slate-900">
                      {activeRole.title}
                    </h4>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="font-mono text-sm font-bold text-emerald-800">
                      {activeRole.salary}
                    </div>
                    <div className="font-mono text-xs text-slate-600">
                      {activeRole.vacancies} · {activeRole.workload}
                    </div>
                  </div>
                </div>

                <div className="mt-3 space-y-3 text-xs text-slate-700">
                  <div>
                    <strong className="text-slate-900">
                      Requisitos de Formação:
                    </strong>{" "}
                    {activeRole.requirements}
                  </div>

                  {activeRole.technologistAlert && (
                    <div className="rounded-md border border-amber-200 bg-amber-50 p-2.5 text-amber-900">
                      <strong>Alerta Tecnólogo:</strong>{" "}
                      {activeRole.technologistAlert}
                    </div>
                  )}

                  {activeRole.ageLimitAlert && (
                    <div className="rounded-md border border-rose-200 bg-rose-50 p-2.5 text-rose-900">
                      <strong>Alerta Etário Militar:</strong>{" "}
                      {activeRole.ageLimitAlert}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-2">
                    <div>
                      <h5 className="font-semibold uppercase tracking-wide text-slate-800">
                        Atribuições na Prática
                      </h5>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4">
                        {activeRole.duties.map((duty, i) => (
                          <li key={i}>{duty}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-semibold uppercase tracking-wide text-slate-800">
                        O que cai na Prova
                      </h5>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4">
                        {activeRole.examTopics.map((topic, i) => (
                          <li key={i}>{topic}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-amber-700" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                Taxa de Inscrição & Isenção
              </h3>
            </div>
            <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-xs font-semibold text-amber-900">
              {selectedExam.exemption.windowStatus}
            </span>
          </div>

          {selectedExam.exemption.shortWindowWarning && (
            <div className="mt-3 rounded-md border border-amber-300 bg-amber-50 p-2.5 text-xs font-semibold text-amber-900">
              {selectedExam.exemption.shortWindowWarning}
            </div>
          )}

          <dl className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Período da Isenção:</dt>
              <dd className="font-mono font-semibold text-slate-900">
                {selectedExam.exemption.startDate} a{" "}
                {selectedExam.exemption.endDate}
              </dd>
            </div>
            <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Valor da Taxa:</dt>
              <dd className="font-mono font-semibold text-slate-900">
                {selectedExam.exemption.feeAmount}
              </dd>
            </div>
            <div className="border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Critérios Elegíveis:</dt>
              <dd className="mt-1 text-slate-800">
                {selectedExam.exemption.eligibleProfiles.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Base Legal:</dt>
              <dd className="mt-0.5 text-slate-700">
                {selectedExam.exemption.legalBasis}
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <History className="h-4 w-4 text-blue-700" />
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
              Histórico, Provas Anteriores & Materiais
            </h3>
          </div>

          <div className="mt-3 text-xs text-slate-700">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-semibold text-slate-900">
                Anos de edições anteriores:
              </span>
              {selectedExam.previousEditionsYears.map((yr) => (
                <span
                  key={yr}
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-800"
                >
                  {yr}
                </span>
              ))}
            </div>
            <p className="mt-2 text-slate-600">
              {selectedExam.lastOccurrenceNote}
            </p>
          </div>

          <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <BookOpen className="h-3.5 w-3.5 text-blue-700" />
              <span>Links de Provas & Material de Estudo</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {selectedExam.studyResources.map((res, idx) => (
                <a
                  key={idx}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-md border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-blue-800 hover:bg-blue-50"
                >
                  <span>{res.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
            Checklist Pessoal & Estágio de Preparação (Salvo Localmente)
          </h3>

          <select
            aria-label="Estágio de estudo"
            value={progress?.studyStage ?? "Monitorando"}
            onChange={(e) =>
              updateStudyStage(selectedExam.id, e.target.value as StudyStage)
            }
            className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-blue-400 focus:outline-none"
          >
            {STUDY_STAGES.map((stage) => (
              <option key={stage} value={stage}>
                Estágio: {stage}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            {(progress?.checklist ?? selectedExam.defaultChecklist).map(
              (item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklistItem(selectedExam.id, item.id)}
                  className={`flex w-full items-start gap-2.5 rounded-md border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    item.done
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-900 line-through"
                      : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  {item.done ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  )}
                  <span>{item.label}</span>
                </button>
              )
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Anotações Pessoais ({selectedExam.shortName})
            </label>
            <textarea
              rows={4}
              value={progress?.notes ?? ""}
              onChange={(e) => updateNotes(selectedExam.id, e.target.value)}
              placeholder="Anote detalhes de edital, datas de isenção, número de protocolo ou matérias prioritárias..."
              className="mt-1.5 w-full rounded-md border border-slate-200 bg-slate-50/60 p-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
