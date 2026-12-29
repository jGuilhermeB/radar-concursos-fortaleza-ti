import type { EducationLevel, ExamRoleDetail } from "@/domain/entities/types";
import type { IRoleOrderingService } from "@/domain/interfaces";

/**
 * Single Responsibility (S): Enforces ascending numeric ordering (Perfil 1..4,
 * Cargo 1, Cargo 3, Cargo 4, etc.) and education-level filtering inside each tab.
 */
export class RoleOrderingService implements IRoleOrderingService {
  private extractNumericOrder(role: ExamRoleDetail): number {
    if (Number.isFinite(role.orderNumber) && role.orderNumber > 0) {
      return role.orderNumber;
    }
    const match = role.codeLabel.match(/\d+/);
    if (match) {
      return Number.parseInt(match[0], 10);
    }
    return Number.MAX_SAFE_INTEGER;
  }

  public sortRolesAscending(roles: ExamRoleDetail[]): ExamRoleDetail[] {
    return [...roles].sort((a, b) => {
      const numA = this.extractNumericOrder(a);
      const numB = this.extractNumericOrder(b);
      if (numA !== numB) {
        return numA - numB;
      }
      return a.codeLabel.localeCompare(b.codeLabel, "pt-BR", { numeric: true });
    });
  }

  public filterRolesByEducation(
    roles: ExamRoleDetail[],
    level: EducationLevel | "ALL"
  ): ExamRoleDetail[] {
    const sorted = this.sortRolesAscending(roles);
    if (level === "ALL") {
      return sorted;
    }
    return sorted.filter((role) => role.educationLevel === level);
  }
}
