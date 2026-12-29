import type { ExamFilterCriteria, PublicExam } from "@/domain/entities/types";
import type { IExamFilterStrategy } from "@/domain/interfaces";

/**
 * Open/Closed (O): Combined Fortaleza-strict filter and sorting strategy.
 * New filter dimensions or sort keys can be added without modifying UI consumers.
 */
export class ExamFilterStrategy implements IExamFilterStrategy {
  public filter(exams: PublicExam[], criteria: ExamFilterCriteria): PublicExam[] {
    const query = criteria.search.trim().toLowerCase();

    const filtered = exams.filter((exam) => {
      if (criteria.onlyFortalezaStrict && !exam.provasEmFortaleza) {
        return false;
      }

      if (criteria.status !== "ALL" && exam.status !== criteria.status) {
        return false;
      }

      if (
        criteria.educationLevel !== "ALL" &&
        !exam.educationLevels.includes(criteria.educationLevel)
      ) {
        return false;
      }

      if (criteria.sphere !== "ALL" && exam.sphere !== criteria.sphere) {
        return false;
      }

      if (
        criteria.onlyOpenExemptions &&
        exam.exemption.windowStatus !== "Aberta" &&
        exam.exemption.windowStatus !== "Iminente"
      ) {
        return false;
      }

      if (query.length > 0) {
        const searchable = [
          exam.organName,
          exam.shortName,
          exam.banca,
          exam.sphere,
          exam.summary,
          exam.localProvaFortaleza,
          ...exam.roles.map((r) => `${r.codeLabel} ${r.title} ${r.requirements}`),
        ]
          .join(" ")
          .toLowerCase();

        if (!searchable.includes(query)) {
          return false;
        }
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (criteria.sortBy) {
        case "salary":
          return b.maxSalaryNumeric - a.maxSalaryNumeric;
        case "deadline":
          return a.registrationDeadlineSort.localeCompare(
            b.registrationDeadlineSort
          );
        case "name":
          return a.organName.localeCompare(b.organName, "pt-BR");
        case "priority":
        default:
          return a.priorityRank - b.priorityRank;
      }
    });
  }
}
