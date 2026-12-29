"use client";

import React, { useMemo, useState } from "react";
import { CalendarDays, ExternalLink, ShieldCheck } from "lucide-react";
import { useRadar } from "@/presentation/context/RadarContext";

interface CalendarEventItem {
  id: string;
  examId: string;
  shortName: string;
  organName: string;
  kind: "Isenção" | "Inscrição" | "Prova";
  dateLabel: string;
  sortKey: string;
  detail: string;
  officialEditalUrl: string;
}

export function CalendarView() {
  const { exams, openExamDetail } = useRadar();
  const [onlyExemptions, setOnlyExemptions] = useState(false);

  const events = useMemo(() => {
    const list: CalendarEventItem[] = [];

    for (const exam of exams) {
      if (
        exam.exemption.windowStatus === "Aberta" ||
        exam.exemption.windowStatus === "Iminente"
      ) {
        list.push({
          id: `${exam.id}-exemption`,
          examId: exam.id,
          shortName: exam.shortName,
          organName: exam.organName,
          kind: "Isenção",
          dateLabel: `${exam.exemption.startDate} a ${exam.exemption.endDate}`,
          sortKey:
            exam.id === "receita-federal" || exam.id === "fab-eags-2028"
              ? "2027-01-05"
              : exam.id.startsWith("bacen")
                ? "2027-01-06"
                : "2027-01-25",
          detail:
            exam.exemption.shortWindowWarning ??
            `Janela ${exam.exemption.windowStatus} · Taxa ${exam.exemption.feeAmount}`,
          officialEditalUrl: exam.officialEditalUrl,
        });
      }

      if (exam.status === "Edital Aberto") {
        list.push({
          id: `${exam.id}-reg`,
          examId: exam.id,
          shortName: exam.shortName,
          organName: exam.organName,
          kind: "Inscrição",
          dateLabel: exam.registrationPeriod,
          sortKey: exam.registrationDeadlineSort,
          detail: `${exam.banca} · ${exam.totalVacanciesLabel}`,
          officialEditalUrl: exam.officialEditalUrl,
        });

        list.push({
          id: `${exam.id}-exam`,
          examId: exam.id,
          shortName: exam.shortName,
          organName: exam.organName,
          kind: "Prova",
          dateLabel: exam.examDate,
          sortKey: exam.id.startsWith("bacen")
            ? "2027-04-11"
            : exam.id === "anpd"
              ? "2027-04-18"
              : "2027-05-01",
          detail: exam.examShiftAlert ?? exam.localProvaFortaleza,
          officialEditalUrl: exam.officialEditalUrl,
        });
      } else {
        list.push({
          id: `${exam.id}-forecast`,
          examId: exam.id,
          shortName: exam.shortName,
          organName: exam.organName,
          kind: "Inscrição",
          dateLabel: exam.registrationPeriod,
          sortKey: exam.registrationDeadlineSort,
          detail: `${exam.status} · ${exam.banca}`,
          officialEditalUrl: exam.officialEditalUrl,
        });
      }
    }

    const filtered = onlyExemptions
      ? list.filter((item) => item.kind === "Isenção")
      : list;

    return filtered.sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  }, [exams, onlyExemptions]);

  return (
    <div className="space-y-4">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-blue-700" />
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Calendário de Isenções, Inscrições & Provas (Fortaleza)
              </h2>
              <p className="text-xs text-slate-600">
                Linha do tempo ordenada por prazo crítico — ative o filtro de
                isenções para priorizar prazos sem taxa.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOnlyExemptions((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              onlyExemptions
                ? "border-amber-300 bg-amber-50 text-amber-900"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-amber-700" />
            <span>
              {onlyExemptions ? "Filtro Ativo: Somente Isenções" : "Somente Isenções"}
            </span>
          </button>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 inline-block w-20 shrink-0 rounded border px-2 py-0.5 text-center font-mono text-[11px] font-semibold ${
                    ev.kind === "Isenção"
                      ? "border-amber-200 bg-amber-50 text-amber-900"
                      : ev.kind === "Prova"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-blue-200 bg-blue-50 text-blue-800"
                  }`}
                >
                  {ev.kind}
                </span>
                <div>
                  <button
                    type="button"
                    onClick={() => openExamDetail(ev.examId)}
                    className="text-left text-sm font-bold text-slate-900 hover:text-blue-700 cursor-pointer"
                  >
                    {ev.organName}
                  </button>
                  <p className="text-xs text-slate-600">{ev.detail}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-23 sm:pl-0">
                <span className="font-mono text-xs font-semibold text-slate-800">
                  {ev.dateLabel}
                </span>
                <a
                  href={ev.officialEditalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-blue-700 hover:bg-blue-50"
                >
                  <span>Fonte</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
