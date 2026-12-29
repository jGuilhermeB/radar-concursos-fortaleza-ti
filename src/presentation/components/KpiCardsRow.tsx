"use client";

import React from "react";
import {
  Building2,
  Clock,
  FileCheck2,
  ShieldAlert,
} from "lucide-react";
import { useRadar } from "@/presentation/context/RadarContext";

export function KpiCardsRow() {
  const { metrics, filters, activeTab, applyQuickFilterAndGoToRadar } =
    useRadar();

  const cards = [
    {
      id: "open-editals",
      title: "Editais Abertos",
      value: metrics.openEditalsCount,
      subtitle: "Links diretos + provas em Fortaleza",
      icon: <FileCheck2 className="h-4 w-4 text-emerald-700" />,
      accentBorder:
        activeTab === "radar" && filters.status === "Edital Aberto"
          ? "border-emerald-400 bg-emerald-50/60"
          : "border-slate-200 bg-white hover:border-emerald-300",
      badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
      onClick: () => applyQuickFilterAndGoToRadar({ status: "Edital Aberto" }),
    },
    {
      id: "exemptions",
      title: "Janelas de Isenção Ativas",
      value: metrics.activeOrImminentExemptionsCount,
      subtitle: "Abertas hoje + iminente BACEN 04–06/01",
      icon: <ShieldAlert className="h-4 w-4 text-amber-700" />,
      accentBorder:
        activeTab === "radar" && filters.onlyOpenExemptions
          ? "border-amber-400 bg-amber-50/60"
          : "border-slate-200 bg-white hover:border-amber-300",
      badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
      onClick: () =>
        applyQuickFilterAndGoToRadar({ onlyOpenExemptions: true }),
    },
    {
      id: "near-release",
      title: "Perto de Sair",
      value: metrics.nearReleaseCount,
      subtitle: "Banca contratada / comissão formada",
      icon: <Clock className="h-4 w-4 text-blue-700" />,
      accentBorder:
        activeTab === "radar" && filters.status === "Perto de Sair"
          ? "border-blue-400 bg-blue-50/60"
          : "border-slate-200 bg-white hover:border-blue-300",
      badgeClass: "bg-blue-50 text-blue-800 border-blue-200",
      onClick: () => applyQuickFilterAndGoToRadar({ status: "Perto de Sair" }),
    },
    {
      id: "total-fortaleza",
      title: "Total Fortaleza TI",
      value: metrics.totalFortalezaExams,
      subtitle: `Inclui ${metrics.predicted2027Count} previstos para 2027`,
      icon: <Building2 className="h-4 w-4 text-slate-700" />,
      accentBorder:
        activeTab === "radar" &&
        filters.status === "ALL" &&
        !filters.onlyOpenExemptions
          ? "border-slate-400 bg-slate-50"
          : "border-slate-200 bg-white hover:border-slate-300",
      badgeClass: "bg-slate-100 text-slate-800 border-slate-200",
      onClick: () => applyQuickFilterAndGoToRadar({ status: "ALL" }),
    },
  ];

  return (
    <section
      aria-label="Indicadores clicáveis do Radar"
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
    >
      {cards.map((card) => (
        <button
          key={card.id}
          type="button"
          onClick={card.onClick}
          className={`group flex flex-col justify-between rounded-lg border p-4 text-left shadow-2xs transition-all cursor-pointer ${card.accentBorder}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              {card.title}
            </span>
            <span
              className={`inline-flex items-center justify-center rounded-md border p-1.5 ${card.badgeClass}`}
            >
              {card.icon}
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="font-mono text-3xl font-bold tracking-tight text-slate-900">
              {card.value}
            </span>
            <span className="text-[11px] font-medium text-blue-700 opacity-85 group-hover:underline">
              Filtrar lista →
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-600">{card.subtitle}</p>
        </button>
      ))}
    </section>
  );
}
