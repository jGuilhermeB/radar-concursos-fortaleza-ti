"use client";

import React, { useState } from "react";
import {
  Bookmark,
  Download,
  ExternalLink,
  Filter,
  LayoutGrid,
  MapPin,
  RotateCcw,
  Search,
  Table2,
} from "lucide-react";
import type {
  EducationLevel,
  ExamSphere,
  ExamStatus,
  PublicExam,
  SortOption,
  ViewMode,
} from "@/domain/entities/types";
import { useRadar } from "@/presentation/context/RadarContext";

function statusBadgeClasses(status: ExamStatus): string {
  switch (status) {
    case "Edital Aberto":
      return "border-emerald-200 bg-emerald-50 text-emerald-800";
    case "Perto de Sair":
      return "border-blue-200 bg-blue-50 text-blue-800";
    case "Previsto 2027":
    default:
      return "border-slate-200 bg-slate-100 text-slate-700";
  }
}

function exemptionBadgeClasses(status: PublicExam["exemption"]["windowStatus"]): string {
  switch (status) {
    case "Aberta":
      return "border-emerald-200 bg-emerald-50 text-emerald-800";
    case "Iminente":
      return "border-amber-200 bg-amber-50 text-amber-800";
    case "Encerrada":
      return "border-rose-200 bg-rose-50 text-rose-800";
    case "A Definir":
    default:
      return "border-slate-200 bg-slate-50 text-slate-600";
  }
}

export function ExamRadarView() {
  const {
    filteredExams,
    exams,
    filters,
    setFilters,
    resetFilters,
    progressMap,
    toggleFavorite,
    openExamDetail,
    sortRolesAscending,
    exportCsv,
  } = useRadar();

  const [viewMode, setViewMode] = useState<ViewMode>("cards");

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-2xs">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-700">
            <MapPin className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>
              <strong>Filtro Geográfico Estrito:</strong> Exibindo{" "}
              <span className="font-mono font-semibold text-slate-900">
                {filteredExams.length}
              </span>{" "}
              de{" "}
              <span className="font-mono font-semibold text-slate-900">
                {exams.length}
              </span>{" "}
              órgãos com prova aplicada em <strong>Fortaleza (CE)</strong>{" "}
              (concursos exclusivos de outros estados como MP-PE, SEFAZ-BA e
              DPE-PB foram excluídos).
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-white text-blue-800 shadow-2xs border border-blue-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  viewMode === "table"
                    ? "bg-white text-blue-800 shadow-2xs border border-blue-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Table2 className="h-3.5 w-3.5" />
                <span>Tabela Densa</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => exportCsv(filteredExams)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Exportar CSV</span>
            </button>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              placeholder="Buscar órgão, banca, cargo, TI, dados..."
              className="w-full rounded-md border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            aria-label="Filtrar por Status"
            value={filters.status}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                status: e.target.value as ExamStatus | "ALL",
              }))
            }
            className="rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-blue-400 focus:outline-none"
          >
            <option value="ALL">Status: Todos</option>
            <option value="Edital Aberto">Edital Aberto</option>
            <option value="Perto de Sair">Perto de Sair</option>
            <option value="Previsto 2027">Previsto 2027</option>
          </select>

          <select
            aria-label="Filtrar por Escolaridade"
            value={filters.educationLevel}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                educationLevel: e.target.value as EducationLevel | "ALL",
              }))
            }
            className="rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-blue-400 focus:outline-none"
          >
            <option value="ALL">Escolaridade: Todas</option>
            <option value="Médio / Técnico">Médio / Técnico</option>
            <option value="Ensino Superior">Ensino Superior</option>
          </select>

          <select
            aria-label="Filtrar por Esfera"
            value={filters.sphere}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                sphere: e.target.value as ExamSphere | "ALL",
              }))
            }
            className="rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-blue-400 focus:outline-none"
          >
            <option value="ALL">Esfera: Todas</option>
            <option value="Federal / Nacional">Federal / Nacional</option>
            <option value="Estadual (CE)">Estadual (CE)</option>
            <option value="Municipal (Fortaleza / RMF)">
              Municipal (Fortaleza / RMF)
            </option>
          </select>

          <select
            aria-label="Ordenar lista"
            value={filters.sortBy}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                sortBy: e.target.value as SortOption,
              }))
            }
            className="rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-blue-400 focus:outline-none"
          >
            <option value="priority">Ordenar: Prioridade</option>
            <option value="salary">Ordenar: Maior Salário</option>
            <option value="deadline">Ordenar: Prazo</option>
            <option value="name">Ordenar: Ordem Alfabética</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.onlyOpenExemptions}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  onlyOpenExemptions: e.target.checked,
                }))
              }
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <Filter className="h-3.5 w-3.5 text-amber-700" />
            <span>Mostrar somente janelas de isenção abertas ou iminentes</span>
          </label>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Limpar filtros</span>
          </button>
        </div>
      </div>

      {filteredExams.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-medium text-slate-800">
            Nenhum concurso encontrado com os filtros selecionados.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100 cursor-pointer"
          >
            Restaurar todos os {exams.length} órgãos de Fortaleza
          </button>
        </div>
      ) : viewMode === "cards" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredExams.map((exam) => {
            const isFav = Boolean(progressMap[exam.id]?.isFavorite);
            const orderedRoles = sortRolesAscending(exam.roles);
            return (
              <article
                key={exam.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-2xs transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${statusBadgeClasses(exam.status)}`}
                      >
                        {exam.status}
                      </span>
                      <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                        {exam.sphere}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(exam.id)}
                      aria-label={`Favoritar ${exam.shortName}`}
                      className={`rounded-md border p-1.5 transition-colors cursor-pointer ${
                        isFav
                          ? "border-amber-300 bg-amber-50 text-amber-700"
                          : "border-slate-200 bg-white text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold text-slate-900 leading-snug">
                    {exam.organName}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                    {exam.summary}
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-2 rounded-md border border-slate-100 bg-slate-50/70 p-2.5 text-xs">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Banca
                      </span>
                      <span className="font-medium text-slate-900">
                        {exam.banca}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Vagas
                      </span>
                      <span className="font-mono font-medium text-slate-900">
                        {exam.totalVacanciesLabel}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Remuneração
                      </span>
                      <span className="font-mono font-semibold text-emerald-800">
                        {exam.salaryRangeLabel}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Inscrições
                      </span>
                      <span className="font-mono text-slate-800">
                        {exam.registrationPeriod}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[11px] font-medium ${exemptionBadgeClasses(exam.exemption.windowStatus)}`}
                    >
                      Isenção: {exam.exemption.windowStatus} ({exam.exemption.endDate})
                    </span>
                    {exam.educationLevels.map((lvl) => (
                      <span
                        key={lvl}
                        className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] text-slate-700"
                      >
                        {lvl}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2.5 text-[11px] text-slate-600">
                    <span className="font-semibold text-slate-700">
                      Cargos / Perfis ({orderedRoles.length}):
                    </span>{" "}
                    {orderedRoles.map((r) => r.codeLabel).join(" · ")}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => openExamDetail(exam.id)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100 cursor-pointer"
                  >
                    <span>Abrir Ficha & Cargos</span>
                  </button>

                  {exam.status === "Edital Aberto" ? (
                    <a
                      href={exam.officialEditalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                      <span>Edital Oficial</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <a
                      href={exam.officialEditalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-700"
                    >
                      <span>Fonte</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-2xs">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-3.5 py-3">Órgão / Esfera</th>
                <th className="px-3.5 py-3">Status & Banca</th>
                <th className="px-3.5 py-3">Escolaridade & Cargos</th>
                <th className="px-3.5 py-3">Vagas & Inicial</th>
                <th className="px-3.5 py-3">Inscrições & Isenção</th>
                <th className="px-3.5 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredExams.map((exam) => {
                const orderedRoles = sortRolesAscending(exam.roles);
                const isFav = Boolean(progressMap[exam.id]?.isFavorite);
                return (
                  <tr key={exam.id} className="hover:bg-slate-50/70">
                    <td className="px-3.5 py-3 align-top">
                      <div className="font-semibold text-slate-900">
                        {exam.organName}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">
                        {exam.sphere} · Prova: Fortaleza (CE)
                      </div>
                    </td>
                    <td className="px-3.5 py-3 align-top">
                      <span
                        className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${statusBadgeClasses(exam.status)}`}
                      >
                        {exam.status}
                      </span>
                      <div className="mt-1 font-medium text-slate-700">
                        {exam.banca}
                      </div>
                    </td>
                    <td className="px-3.5 py-3 align-top">
                      <div className="font-medium text-slate-800">
                        {exam.educationLevels.join(" / ")}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">
                        {orderedRoles.map((r) => r.codeLabel).join(" · ")}
                      </div>
                    </td>
                    <td className="px-3.5 py-3 align-top font-mono">
                      <div className="font-medium text-slate-900">
                        {exam.totalVacanciesLabel}
                      </div>
                      <div className="mt-0.5 font-semibold text-emerald-800">
                        {exam.salaryRangeLabel}
                      </div>
                    </td>
                    <td className="px-3.5 py-3 align-top font-mono">
                      <div className="text-slate-800">{exam.registrationPeriod}</div>
                      <div className="mt-1">
                        <span
                          className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-medium ${exemptionBadgeClasses(exam.exemption.windowStatus)}`}
                        >
                          Isenção: {exam.exemption.windowStatus} ({exam.exemption.endDate})
                        </span>
                      </div>
                    </td>
                    <td className="px-3.5 py-3 align-top text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleFavorite(exam.id)}
                          aria-label={`Favoritar ${exam.shortName}`}
                          className={`rounded border p-1 cursor-pointer ${
                            isFav
                              ? "border-amber-300 bg-amber-50 text-amber-700"
                              : "border-slate-200 bg-white text-slate-400 hover:text-slate-700"
                          }`}
                        >
                          <Bookmark className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openExamDetail(exam.id)}
                          className="rounded border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800 hover:bg-blue-100 cursor-pointer"
                        >
                          Ficha
                        </button>
                        <a
                          href={exam.officialEditalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <span>Edital</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
