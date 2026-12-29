"use client";

import React from "react";
import { BarChart3, BellRing, CheckCircle2, MapPinOff } from "lucide-react";
import { useRadar } from "@/presentation/context/RadarContext";

export function PanoramaSkillView() {
  const { metrics, skillConfig } = useRadar();

  const total = Math.max(metrics.totalFortalezaExams, 1);

  const sphereBars = [
    {
      label: "Federal / Nacional (prova em Fortaleza)",
      count: metrics.bySphere["Federal / Nacional"],
      colorClass: "bg-blue-600",
    },
    {
      label: "Estadual (Ceará)",
      count: metrics.bySphere["Estadual (CE)"],
      colorClass: "bg-emerald-600",
    },
    {
      label: "Municipal (Fortaleza / RMF)",
      count: metrics.bySphere["Municipal (Fortaleza / RMF)"],
      colorClass: "bg-amber-500",
    },
  ];

  const statusBars = [
    {
      label: "Edital Aberto (Links Oficiais Diretos)",
      count: metrics.byStatus["Edital Aberto"],
      colorClass: "bg-emerald-600",
    },
    {
      label: "Perto de Sair (Banca / Comissão)",
      count: metrics.byStatus["Perto de Sair"],
      colorClass: "bg-blue-600",
    },
    {
      label: "Previsto 2027",
      count: metrics.byStatus["Previsto 2027"],
      colorClass: "bg-slate-500",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <BarChart3 className="h-5 w-5 text-blue-700" />
            <h2 className="text-base font-bold text-slate-900">
              Panorama por Esfera ({metrics.totalFortalezaExams} Órgãos)
            </h2>
          </div>

          <div className="mt-4 space-y-4">
            {sphereBars.map((bar) => {
              const pct = Math.round((bar.count / total) * 100);
              return (
                <div key={bar.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800">
                      {bar.label}
                    </span>
                    <span className="font-mono font-semibold text-slate-900">
                      {bar.count} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${bar.colorClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] font-semibold uppercase text-slate-500">
                Aceitam Médio / Técnico
              </span>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900">
                {metrics.mediumTechSupportedCount} órgãos
              </p>
            </div>
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] font-semibold uppercase text-slate-500">
                Aceitam Ensino Superior
              </span>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900">
                {metrics.superiorSupportedCount} órgãos
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <BarChart3 className="h-5 w-5 text-emerald-700" />
            <h2 className="text-base font-bold text-slate-900">
              Panorama por Status de Edital
            </h2>
          </div>

          <div className="mt-4 space-y-4">
            {statusBars.map((bar) => {
              const pct = Math.round((bar.count / total) * 100);
              return (
                <div key={bar.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800">
                      {bar.label}
                    </span>
                    <span className="font-mono font-semibold text-slate-900">
                      {bar.count} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${bar.colorClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-md border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-900">
            <strong>Monitoramento Ativo:</strong> Você acompanha{" "}
            <span className="font-mono font-bold">
              {metrics.monitoredExemptionsCount}
            </span>{" "}
            isenções e possui{" "}
            <span className="font-mono font-bold">
              {metrics.favoritesCount}
            </span>{" "}
            órgãos salvos nos Favoritos.
          </div>
        </section>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <BellRing className="h-5 w-5 text-blue-700" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Especificação da Skill{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-blue-800">
                  {skillConfig.skillName}
                </code>{" "}
                & Rotina Diária 12h / 20h
              </h2>
              <p className="text-xs text-slate-600">
                Tarefa agendada: <strong>{skillConfig.taskTitle}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {skillConfig.dailySchedules.map((slot) => (
              <span
                key={slot}
                className="rounded-md border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-800"
              >
                {slot}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="space-y-3 text-xs text-slate-700">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <div>
                <strong className="text-slate-900">Escopo Geográfico:</strong>{" "}
                {skillConfig.geographicRule}
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <div>
                <strong className="text-slate-900">Foco de Escolaridade:</strong>{" "}
                {skillConfig.educationFocus}
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div>
                <strong className="text-slate-900">
                  Prioridade de Isenções:
                </strong>{" "}
                {skillConfig.exemptionPriorityRule}
              </div>
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-slate-900">
              <MapPinOff className="h-4 w-4 text-rose-700" />
              <span>Exemplos de Concursos Excluídos (Fora de Fortaleza)</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600">
              {skillConfig.excludedOutOfStateExamples.map((ex) => (
                <li key={ex}>{ex}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
