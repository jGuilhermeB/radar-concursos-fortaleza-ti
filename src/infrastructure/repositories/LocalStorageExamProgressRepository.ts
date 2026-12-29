import type {
  PublicExam,
  StudyStage,
  UserExamProgress,
} from "@/domain/entities/types";
import type { IExamRepository } from "@/domain/interfaces";

const STORAGE_KEY = "radar_concursos_fortaleza_ti_state_v1";

export function buildSeedProgressMap(
  exams: PublicExam[]
): Record<string, UserExamProgress> {
  const defaultFavorites = new Set([
    "bacen-auditor",
    "anpd",
    "receita-federal",
    "bnb",
  ]);
  const defaultMonitoredExemptions = new Set([
    "bacen-tecnico",
    "bacen-auditor",
    "anpd",
    "receita-federal",
    "fab-eags-2028",
    "bnb",
  ]);

  const map: Record<string, UserExamProgress> = {};
  for (const exam of exams) {
    map[exam.id] = {
      examId: exam.id,
      isFavorite: defaultFavorites.has(exam.id),
      isMonitoringExemption: defaultMonitoredExemptions.has(exam.id),
      studyStage:
        exam.id === "anpd" || exam.id === "bacen-auditor"
          ? "Edital Lido"
          : "Monitorando",
      checklist: exam.defaultChecklist.map((item) => ({ ...item })),
      notes: "",
      updatedAt: "2026-12-28",
    };
  }
  return map;
}

/**
 * Dependency Inversion (D) & Liskov Substitution (L):
 * Browser persistence implementation of IExamRepository.
 * Safely degrades to deterministic seed state during SSR.
 */
export class LocalStorageExamProgressRepository implements IExamRepository {
  private readonly seedProgressMap: Record<string, UserExamProgress>;

  constructor(private readonly seedExams: PublicExam[]) {
    this.seedProgressMap = buildSeedProgressMap(seedExams);
  }

  private isBrowser(): boolean {
    return (
      typeof window !== "undefined" &&
      typeof window.localStorage !== "undefined"
    );
  }

  private cloneSeedProgress(): Record<string, UserExamProgress> {
    const cloned: Record<string, UserExamProgress> = {};
    for (const [key, value] of Object.entries(this.seedProgressMap)) {
      cloned[key] = {
        ...value,
        checklist: value.checklist.map((item) => ({ ...item })),
      };
    }
    return cloned;
  }

  public getExams(): PublicExam[] {
    return this.seedExams;
  }

  public getAllProgress(): Record<string, UserExamProgress> {
    if (!this.isBrowser()) {
      return this.cloneSeedProgress();
    }

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seeded = this.cloneSeedProgress();
        this.saveAllProgress(seeded);
        return seeded;
      }

      const parsed = JSON.parse(raw) as Record<string, UserExamProgress>;
      if (!parsed || typeof parsed !== "object") {
        const seeded = this.cloneSeedProgress();
        this.saveAllProgress(seeded);
        return seeded;
      }

      const merged = this.cloneSeedProgress();
      for (const exam of this.seedExams) {
        if (parsed[exam.id]) {
          merged[exam.id] = {
            ...merged[exam.id],
            ...parsed[exam.id],
            checklist: Array.isArray(parsed[exam.id].checklist)
              ? parsed[exam.id].checklist
              : merged[exam.id].checklist,
          };
        }
      }
      return merged;
    } catch {
      return this.cloneSeedProgress();
    }
  }

  public saveAllProgress(progressMap: Record<string, UserExamProgress>): void {
    if (!this.isBrowser()) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  public toggleFavorite(examId: string): Record<string, UserExamProgress> {
    const current = this.getAllProgress();
    const existing = current[examId];
    if (!existing) return current;

    const updated = {
      ...current,
      [examId]: {
        ...existing,
        isFavorite: !existing.isFavorite,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    this.saveAllProgress(updated);
    return updated;
  }

  public toggleExemptionMonitoring(
    examId: string
  ): Record<string, UserExamProgress> {
    const current = this.getAllProgress();
    const existing = current[examId];
    if (!existing) return current;

    const updated = {
      ...current,
      [examId]: {
        ...existing,
        isMonitoringExemption: !existing.isMonitoringExemption,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    this.saveAllProgress(updated);
    return updated;
  }

  public updateStudyStage(
    examId: string,
    stage: StudyStage
  ): Record<string, UserExamProgress> {
    const current = this.getAllProgress();
    const existing = current[examId];
    if (!existing) return current;

    const updated = {
      ...current,
      [examId]: {
        ...existing,
        studyStage: stage,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    this.saveAllProgress(updated);
    return updated;
  }

  public toggleChecklistItem(
    examId: string,
    itemId: string
  ): Record<string, UserExamProgress> {
    const current = this.getAllProgress();
    const existing = current[examId];
    if (!existing) return current;

    const updated = {
      ...current,
      [examId]: {
        ...existing,
        checklist: existing.checklist.map((item) =>
          item.id === itemId ? { ...item, done: !item.done } : item
        ),
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    this.saveAllProgress(updated);
    return updated;
  }

  public updateNotes(
    examId: string,
    notes: string
  ): Record<string, UserExamProgress> {
    const current = this.getAllProgress();
    const existing = current[examId];
    if (!existing) return current;

    const updated = {
      ...current,
      [examId]: {
        ...existing,
        notes,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    this.saveAllProgress(updated);
    return updated;
  }

  public resetProgress(): Record<string, UserExamProgress> {
    const seeded = this.cloneSeedProgress();
    this.saveAllProgress(seeded);
    return seeded;
  }
}
