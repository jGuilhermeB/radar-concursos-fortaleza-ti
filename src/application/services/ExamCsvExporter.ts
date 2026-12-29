import type { PublicExam, UserExamProgress } from "@/domain/entities/types";
import type { IExamCsvExporter } from "@/domain/interfaces";

/**
 * Single Responsibility (S): Exports tracked/favorited Fortaleza exams to
 * Excel-friendly UTF-8 BOM CSV strictly inside client event handlers.
 */
export class ExamCsvExporter implements IExamCsvExporter {
  private escapeCsv(value: string): string {
    const clean = value.replace(/\r?\n|\r/g, " ").trim();
    if (clean.includes(";") || clean.includes('"') || clean.includes(",")) {
      return `"${clean.replace(/"/g, '""')}"`;
    }
    return clean;
  }

  public export(
    exams: PublicExam[],
    progressMap: Record<string, UserExamProgress>
  ): void {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    const headers = [
      "Órgão",
      "Sigla",
      "Esfera",
      "Status",
      "Banca",
      "Escolaridade",
      "Vagas",
      "Remuneração",
      "Inscrições",
      "Data da Prova",
      "Janela de Isenção",
      "Período de Isenção",
      "Taxa",
      "Favorito",
      "Estágio de Estudo",
      "Monitorar Isenção",
      "Local de Prova",
      "Link Oficial",
    ];

    const rows = exams.map((exam) => {
      const progress = progressMap[exam.id];
      const checklistDone = progress
        ? progress.checklist.filter((item) => item.done).length
        : 0;
      const checklistTotal = progress
        ? progress.checklist.length
        : exam.defaultChecklist.length;

      return [
        exam.organName,
        exam.shortName,
        exam.sphere,
        exam.status,
        exam.banca,
        exam.educationLevels.join(" / "),
        exam.totalVacanciesLabel,
        exam.salaryRangeLabel,
        exam.registrationPeriod,
        exam.examDate,
        exam.exemption.windowStatus,
        `${exam.exemption.startDate} a ${exam.exemption.endDate}`,
        exam.exemption.feeAmount,
        progress?.isFavorite ? "Sim" : "Não",
        `${progress?.studyStage ?? "Monitorando"} (${checklistDone}/${checklistTotal})`,
        progress?.isMonitoringExemption ? "Sim" : "Não",
        exam.localProvaFortaleza,
        exam.officialEditalUrl,
      ]
        .map((cell) => this.escapeCsv(String(cell)))
        .join(";");
    });

    const csvContent = "\uFEFF" + [headers.join(";"), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `radar-concursos-fortaleza-ti-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  }
}
