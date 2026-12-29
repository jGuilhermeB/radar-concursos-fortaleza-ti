import type { ExemptionAlertItem, PublicExam } from "@/domain/entities/types";
import type { IExemptionAlertService } from "@/domain/interfaces";

/**
 * Single Responsibility (S): Classifies and orders fee-exemption windows
 * (Aberta / Iminente) with critical alerts for short windows such as BACEN.
 */
export class ExemptionAlertService implements IExemptionAlertService {
  public getActiveAndImminentAlerts(exams: PublicExam[]): ExemptionAlertItem[] {
    const items: ExemptionAlertItem[] = [];

    for (const exam of exams) {
      if (
        exam.exemption.windowStatus !== "Aberta" &&
        exam.exemption.windowStatus !== "Iminente"
      ) {
        continue;
      }

      const isShortWindow = Boolean(exam.exemption.shortWindowWarning);
      const urgencyLevel: ExemptionAlertItem["urgencyLevel"] =
        exam.exemption.windowStatus === "Aberta"
          ? "aberta"
          : isShortWindow
            ? "critica"
            : "iminente";

      const message =
        exam.exemption.shortWindowWarning ??
        (exam.exemption.windowStatus === "Aberta"
          ? `Janela de isenção ABERTA (${exam.exemption.startDate} a ${exam.exemption.endDate}) — Taxa ${exam.exemption.feeAmount}`
          : `Janela de isenção IMINENTE (${exam.exemption.startDate} a ${exam.exemption.endDate}) — Taxa ${exam.exemption.feeAmount}`);

      items.push({
        examId: exam.id,
        shortName: exam.shortName,
        organName: exam.organName,
        windowStatus: exam.exemption.windowStatus,
        startDate: exam.exemption.startDate,
        endDate: exam.exemption.endDate,
        feeAmount: exam.exemption.feeAmount,
        urgencyLevel,
        message,
        officialEditalUrl: exam.officialEditalUrl,
      });
    }

    const urgencyOrder: Record<ExemptionAlertItem["urgencyLevel"], number> = {
      aberta: 1,
      critica: 2,
      iminente: 3,
      monitorada: 4,
    };

    return items.sort(
      (a, b) => urgencyOrder[a.urgencyLevel] - urgencyOrder[b.urgencyLevel]
    );
  }

  public countActiveOrImminent(exams: PublicExam[]): number {
    return exams.filter(
      (exam) =>
        exam.exemption.windowStatus === "Aberta" ||
        exam.exemption.windowStatus === "Iminente"
    ).length;
  }
}
