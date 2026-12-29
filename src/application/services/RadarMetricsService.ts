import type {
  ExamSphere,
  ExamStatus,
  PublicExam,
  RadarMetrics,
  UserExamProgress,
} from "@/domain/entities/types";
import type {
  IExemptionAlertService,
  IRadarMetricsCalculator,
} from "@/domain/interfaces";

/**
 * Single Responsibility (S): Computes all KPIs, sphere breakdowns, and counts
 * dynamically from the active dataset without hardcoded organ totals.
 */
export class RadarMetricsService implements IRadarMetricsCalculator {
  constructor(private readonly exemptionAlertService: IExemptionAlertService) {}

  public calculate(
    exams: PublicExam[],
    progressMap: Record<string, UserExamProgress>
  ): RadarMetrics {
    const fortExams = exams.filter((exam) => exam.provasEmFortaleza);

    const bySphere: Record<ExamSphere, number> = {
      "Federal / Nacional": 0,
      "Estadual (CE)": 0,
      "Municipal (Fortaleza / RMF)": 0,
    };

    const byStatus: Record<ExamStatus, number> = {
      "Edital Aberto": 0,
      "Perto de Sair": 0,
      "Previsto 2027": 0,
    };

    let mediumTechSupportedCount = 0;
    let superiorSupportedCount = 0;

    for (const exam of fortExams) {
      bySphere[exam.sphere] += 1;
      byStatus[exam.status] += 1;
      if (exam.educationLevels.includes("Médio / Técnico")) {
        mediumTechSupportedCount += 1;
      }
      if (exam.educationLevels.includes("Ensino Superior")) {
        superiorSupportedCount += 1;
      }
    }

    const progressValues = Object.values(progressMap);
    const favoritesCount = progressValues.filter((item) => item.isFavorite).length;
    const monitoredExemptionsCount = progressValues.filter(
      (item) => item.isMonitoringExemption
    ).length;

    return {
      totalFortalezaExams: fortExams.length,
      openEditalsCount: byStatus["Edital Aberto"],
      activeOrImminentExemptionsCount:
        this.exemptionAlertService.countActiveOrImminent(fortExams),
      nearReleaseCount: byStatus["Perto de Sair"],
      predicted2027Count: byStatus["Previsto 2027"],
      mediumTechSupportedCount,
      superiorSupportedCount,
      favoritesCount,
      monitoredExemptionsCount,
      bySphere,
      byStatus,
    };
  }
}
