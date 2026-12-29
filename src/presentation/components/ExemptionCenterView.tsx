"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Bell,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import type { ExemptionWindowStatus } from "@/domain/entities/types";
import { useRadar } from "@/presentation/context/RadarContext";

export function ExemptionCenterView() {
  const {
    exams,
    exemptionAlerts,
    progressMap,
    toggleExemptionMonitoring,
    openExamDetail,
  } = useRadar();

  const [statusFilter, setStatusFilter] = useState<
    ExemptionWindowStatus | "ALL"
  >("ALL");
  const [onlyMonitored, setOnlyMonitored] = useState(false);

  const filteredList = useMemo(() => {
    return exams.filter((exam) => {
      if (
        statusFilter !== "ALL" &&
        exam.exemption.windowStatus !== statusFilter
      ) {
        return false;
      }
      if (onlyMonitored && !progressMap[exam.id]?.isMonitoringExemption) {
        return false;
      }
      return true;
    });
  }, [exams, statusFilter, onlyMonitored, progressMap]);

  return (
    <div className="space-y-4">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-700" />
              <h2 className="text-lg font-bold text-slate-900">
                Central de Isenções & Taxas de Inscrição
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Monitoramento prioritário de janelas de isenção (CadÚnico,
              doador de medula óssea Redome, doador de sangue e escola pública
              CE) — atualizado pela skill <code className="font-mono">concursos</code> às 12:00 e 20:00.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["ALL", "Aberta", "Iminente", "A Definir"] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    statusFilter === st
                      ? "border-blue-300 bg-blue-50 text-blue-800"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {st === "ALL" ? "Todas" : st}
                </button>
              )
            )}

            <label className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyMonitored}
                onChange={(e) => setOnlyMonitored(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600"
              />
              <span>Somente monitorados</span>
            </label>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {exemptionAlerts.map((alert) => (
            <div
              key={alert.examId}
              className={`flex flex-col justify-between rounded-lg border p-4 ${
                alert.urgencyLevel === "aberta"
                  ? "border-emerald-200 bg-emerald-50/50"
                  : "border-amber-200 bg-amber-50/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[11px] font-bold uppercase ${
                      alert.urgencyLevel === "aberta"
                        ? "border-emerald-300 bg-white text-emerald-800"
                        : "border-amber-300 bg-white text-amber-900"
                    }`}
                  >
                    Isenção {alert.windowStatus}
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-700">
                    Taxa: {alert.feeAmount}
                  </span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-slate-900">
                  {alert.organName}
                </h3>
                <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-700">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                  <span>{alert.message}</span>
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5">
                <button
                  type="button"
                  onClick={() => openExamDetail(alert.examId)}
                  className="text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
                >
                  Abrir ficha do órgão →
                </button>
                <a
                  href={alert.officialEditalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <span>Edital Oficial</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-2xs">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
          <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
            <tr>
              <th className="px-4 py-3">Órgão</th>
              <th className="px-4 py-3">Janela de Isenção</th>
              <th className="px-4 py-3">Taxa</th>
              <th className="px-4 py-3">Critérios & Documentos</th>
              <th className="px-4 py-3 text-right">Monitoramento</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredList.map((exam) => {
              const isMonitored = Boolean(
                progressMap[exam.id]?.isMonitoringExemption
              );
              return (
                <tr key={exam.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 align-top">
                    <button
                      type="button"
                      onClick={() => openExamDetail(exam.id)}
                      className="text-left font-bold text-slate-900 hover:text-blue-700 cursor-pointer"
                    >
                      {exam.organName}
                    </button>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      {exam.status} · {exam.banca}
                    </div>
                  </td>
                  <td className="px-4 py-3 align-top font-mono">
                    <span
                      className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${
                        exam.exemption.windowStatus === "Aberta"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : exam.exemption.windowStatus === "Iminente"
                            ? "border-amber-200 bg-amber-50 text-amber-800"
                            : "border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {exam.exemption.windowStatus}
                    </span>
                    <div className="mt-1 text-slate-700">
                      {exam.exemption.startDate} → {exam.exemption.endDate}
                    </div>
                  </td>
                  <td className="px-4 py-3 align-top font-mono font-medium text-slate-800">
                    {exam.exemption.feeAmount}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="text-slate-800">
                      {exam.exemption.eligibleProfiles.join(" · ")}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      {exam.exemption.legalBasis}
                    </div>
                  </td>
                  <td className="px-4 py-3 align-top text-right">
                    <button
                      type="button"
                      onClick={() => toggleExemptionMonitoring(exam.id)}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        isMonitored
                          ? "border-blue-300 bg-blue-50 text-blue-800"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Bell className="h-3.5 w-3.5" />
                      <span>{isMonitored ? "Monitorando" : "Monitorar"}</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
