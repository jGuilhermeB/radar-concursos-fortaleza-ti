"use client";

import React from "react";
import {
  BellRing,
  BookmarkCheck,
  CalendarDays,
  Compass,
  FileSpreadsheet,
  FolderKanban,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import type { RadarTabId } from "@/domain/entities/types";
import { useRadar } from "@/presentation/context/RadarContext";

interface NavItem {
  id: RadarTabId;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export function Header() {
  const { activeTab, setActiveTab, metrics, skillConfig } = useRadar();

  const navItems: NavItem[] = [
    {
      id: "radar",
      label: "Radar Geral",
      icon: <Compass className="h-4 w-4" />,
      badge: metrics.totalFortalezaExams,
    },
    {
      id: "orgao",
      label: "Ficha por Órgão",
      icon: <FolderKanban className="h-4 w-4" />,
    },
    {
      id: "isencoes",
      label: "Central de Isenções",
      icon: <ShieldCheck className="h-4 w-4" />,
      badge: metrics.activeOrImminentExemptionsCount,
    },
    {
      id: "calendario",
      label: "Calendário",
      icon: <CalendarDays className="h-4 w-4" />,
    },
    {
      id: "favoritos",
      label: "Favoritos",
      icon: <BookmarkCheck className="h-4 w-4" />,
      badge: metrics.favoritesCount,
    },
    {
      id: "panorama",
      label: "Panorama & Skill",
      icon: <FileSpreadsheet className="h-4 w-4" />,
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700 font-bold text-sm">
                RC
              </span>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                RadarConcursos Fortaleza · TI
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                <MapPin className="h-3.5 w-3.5" />
                Provas em Fortaleza (CE)
              </span>
            </div>
            <p className="text-xs text-slate-600 sm:text-sm">
              {metrics.totalFortalezaExams} órgãos mapeados com aplicação em
              Fortaleza · Nível Médio/Técnico e Superior TI · Referência{" "}
              <span className="font-mono font-medium text-slate-800">
                {skillConfig.referenceDateLabel}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700">
              <BellRing className="h-3.5 w-3.5 text-blue-600" />
              <span>
                Skill <strong className="font-semibold">{skillConfig.skillName}</strong>:{" "}
                <span className="font-mono text-slate-900">12:00 / 20:00</span>{" "}
                BRT
              </span>
            </div>
            <div className="inline-flex items-center rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-mono text-slate-600">
              v2.1 Editorial Claro
            </div>
          </div>
        </div>

        <nav
          aria-label="Navegação principal"
          className="flex gap-1.5 overflow-x-auto pb-3"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-md border px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                  isActive
                    ? "border-blue-300 bg-blue-50 font-semibold text-blue-800 shadow-2xs"
                    : "border-slate-200 bg-white font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {typeof item.badge === "number" && (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-xs ${
                      isActive
                        ? "bg-blue-100 text-blue-900"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
