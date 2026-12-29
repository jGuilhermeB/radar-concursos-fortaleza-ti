"use client";

import React from "react";
import { CalendarView } from "@/presentation/components/CalendarView";
import { ExamDetailSheet } from "@/presentation/components/ExamDetailSheet";
import { ExamRadarView } from "@/presentation/components/ExamRadarView";
import { ExemptionAlertStrip } from "@/presentation/components/ExemptionAlertStrip";
import { ExemptionCenterView } from "@/presentation/components/ExemptionCenterView";
import { FavoritesView } from "@/presentation/components/FavoritesView";
import { Header } from "@/presentation/components/Header";
import { KpiCardsRow } from "@/presentation/components/KpiCardsRow";
import { PanoramaSkillView } from "@/presentation/components/PanoramaSkillView";
import { RadarProvider, useRadar } from "@/presentation/context/RadarContext";

function RadarDashboardContent() {
  const { activeTab } = useRadar();

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <Header />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        <ExemptionAlertStrip />
        <KpiCardsRow />

        {activeTab === "radar" && <ExamRadarView />}
        {activeTab === "orgao" && <ExamDetailSheet />}
        {activeTab === "isencoes" && <ExemptionCenterView />}
        {activeTab === "calendario" && <CalendarView />}
        {activeTab === "favoritos" && <FavoritesView />}
        {activeTab === "panorama" && <PanoramaSkillView />}
      </main>
    </div>
  );
}

export default function HomePage() {
  return (
    <RadarProvider>
      <RadarDashboardContent />
    </RadarProvider>
  );
}
