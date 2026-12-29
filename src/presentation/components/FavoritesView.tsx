"use client";

import React, { useMemo } from "react";
import {
  BookmarkCheck,
  Download,
  ExternalLink,
  RotateCcw,
  Trash2,
} from "lucide-react";
import type { StudyStage } from "@/domain/entities/types";
import { useRadar } from "@/presentation/context/RadarContext";

const STAGES: StudyStage[] = [
  "Monitorando",
  "Edital Lido",
  "Isenção Solicitada",
  "Inscrito",
  "Estudando",
];

export function FavoritesView() {
  const {
    exams,
    progressMap,
    toggleFavorite,
    updateStudyStage,
    openExamDetail,
    exportCsv,
    resetProgress,
  } = useRadar();

  const favoriteExams = useMemo(
    () => exams.filter((exam) => progressMap[exam.id]?.isFavorite),
    [exams, progressMap]
  );

  return (
    <div className="space-y-4">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="h-5 w-5 text-blue-700" />
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Meus Concursos Favoritos & Estágios de Estudo
              </h2>
              <p className="text-xs text-slate-600">
                {favoriteExams.length} alvos salvos localmente no navegador
                (com exportação em CSV compatível com Excel).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => exportCsv(favoriteExams)}
              className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Exportar Favoritos (CSV)</span>
            </button>

            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restaurar Padrão</span>
            </button>
          </div>
        </div>

        {favoriteExams.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-600">
            Nenhum concurso favoritado no momento. Marque órgãos no Radar Geral
            para acompanhar seus estágios de estudo aqui.
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {favoriteExams.map((exam) => {
              const progress = progressMap[exam.id];
              const totalChecks = progress?.checklist.length ?? 0;
              const doneChecks =
                progress?.checklist.filter((c) => c.done).length ?? 0;
              const pct =
                totalChecks > 0
                  ? Math.round((doneChecks / totalChecks) * 100)
                  : 0;

              return (
                <article
                  key={exam.id}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                          {exam.status} · {exam.banca}
                        </span>
                        <h3 className="mt-2 text-base font-bold text-slate-900">
                          {exam.organName}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(exam.id)}
                        aria-label={`Remover ${exam.shortName} dos favoritos`}
                        className="rounded border border-slate-200 bg-white p-1.5 text-slate-500 hover:text-rose-700 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-slate-700">
                      <span>{exam.salaryRangeLabel}</span>
                      <span>·</span>
                      <span>Inscr.: {exam.registrationPeriod}</span>
                    </div>

                    <div className="mt-3">
                      <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Estágio de Preparação
                      </label>
                      <select
                        value={progress?.studyStage ?? "Monitorando"}
                        onChange={(e) =>
                          updateStudyStage(
                            exam.id,
                            e.target.value as StudyStage
                          )
                        }
                        className="mt-1 w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                      >
                        {STAGES.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[11px] text-slate-600">
                        <span>Checklist do Órgão</span>
                        <span className="font-mono font-semibold">
                          {doneChecks}/{totalChecks} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-emerald-600 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3">
                    <button
                      type="button"
                      onClick={() => openExamDetail(exam.id)}
                      className="text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
                    >
                      Abrir Ficha & Checklist →
                    </button>
                    <a
                      href={exam.officialEditalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-blue-700"
                    >
                      <span>Edital / Fonte</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
