"use client";

import React from "react";
import { AlertTriangle, ArrowRight, ExternalLink, FileText } from "lucide-react";
import { useRadar } from "@/presentation/context/RadarContext";

export function ExemptionAlertStrip() {
  const { openEditals, exemptionAlerts, openExamDetail, setActiveTab } =
    useRadar();

  return (
    <section
      aria-label="Plantão de Isenções e Editais Abertos"
      className="rounded-lg border border-slate-200 bg-white p-4 shadow-2xs"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 rounded-md border border-amber-200 bg-amber-50 p-1.5 text-amber-700">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                Plantão de Isenções & Links Diretos dos {openEditals.length} Editais Abertos
              </h2>
              <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-xs font-medium text-amber-800">
                {exemptionAlerts.length} janelas ativas/iminentes
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Janelas abertas:{" "}
              <strong className="text-slate-900">ANPD</strong> (até{" "}
              <span className="font-mono">25/01</span>),{" "}
              <strong className="text-slate-900">Receita Federal</strong> (até{" "}
              <span className="font-mono">05/01</span>),{" "}
              <strong className="text-slate-900">FAB EAGS 2028</strong> (até{" "}
              <span className="font-mono">05/01</span>). Alerta janela curta:{" "}
              <strong className="text-amber-800">BACEN Técnico & Auditor</strong>{" "}
              (<span className="font-mono font-semibold">04/01 a 06/01/2027</span>).
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab("isencoes")}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 cursor-pointer lg:self-center"
        >
          <span>Abrir Central de Isenções</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
        {openEditals.map((exam) => (
          <div
            key={exam.id}
            className="inline-flex items-center overflow-hidden rounded-md border border-slate-200 bg-slate-50 text-xs"
          >
            <button
              type="button"
              onClick={() => openExamDetail(exam.id)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
              title={`Abrir ficha de ${exam.organName}`}
            >
              <FileText className="h-3.5 w-3.5 text-blue-600" />
              <span>{exam.shortName}</span>
              <span className="font-mono text-[11px] text-slate-500">
                ({exam.banca})
              </span>
            </button>
            <a
              href={exam.officialEditalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border-l border-slate-200 bg-white px-2.5 py-1.5 font-medium text-blue-700 hover:bg-blue-50"
              title={`Abrir edital oficial de ${exam.shortName}`}
            >
              <span>Edital</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
