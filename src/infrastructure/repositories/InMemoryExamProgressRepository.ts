import type {
  PublicExam,
  StudyStage,
  UserExamProgress,
} from "@/domain/entities/types";
import type { IExamRepository } from "@/domain/interfaces";
import { buildSeedProgressMap } from "./LocalStorageExamProgressRepository";

/**
 * Liskov Substitution (L): In-memory implementation of IExamRepository,
 * interchangeable with LocalStorageExamProgressRepository for testing or SSR.
 */
export class InMemoryExamProgressRepository implements IExamRepository {
  private progressMap: Record<string, UserExamProgress>;

  constructor(private readonly seedExams: PublicExam[]) {
    this.progressMap = buildSeedProgressMap(seedExams);
  }

  public getExams(): PublicExam[] {
    return this.seedExams;
  }

  public getAllProgress(): Record<string, UserExamProgress> {
    return { ...this.progressMap };
  }

  public saveAllProgress(progressMap: Record<string, UserExamProgress>): void {
    this.progressMap = { ...progressMap };
  }

  public toggleFavorite(examId: string): Record<string, UserExamProgress> {
    const existing = this.progressMap[examId];
    if (!existing) return this.getAllProgress();
    this.progressMap = {
      ...this.progressMap,
      [examId]: {
        ...existing,
        isFavorite: !existing.isFavorite,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    return this.getAllProgress();
  }

  public toggleExemptionMonitoring(
    examId: string
  ): Record<string, UserExamProgress> {
    const existing = this.progressMap[examId];
    if (!existing) return this.getAllProgress();
    this.progressMap = {
      ...this.progressMap,
      [examId]: {
        ...existing,
        isMonitoringExemption: !existing.isMonitoringExemption,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    return this.getAllProgress();
  }

  public updateStudyStage(
    examId: string,
    stage: StudyStage
  ): Record<string, UserExamProgress> {
    const existing = this.progressMap[examId];
    if (!existing) return this.getAllProgress();
    this.progressMap = {
      ...this.progressMap,
      [examId]: {
        ...existing,
        studyStage: stage,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    return this.getAllProgress();
  }

  public toggleChecklistItem(
    examId: string,
    itemId: string
  ): Record<string, UserExamProgress> {
    const existing = this.progressMap[examId];
    if (!existing) return this.getAllProgress();
    this.progressMap = {
      ...this.progressMap,
      [examId]: {
        ...existing,
        checklist: existing.checklist.map((item) =>
          item.id === itemId ? { ...item, done: !item.done } : item
        ),
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    return this.getAllProgress();
  }

  public updateNotes(
    examId: string,
    notes: string
  ): Record<string, UserExamProgress> {
    const existing = this.progressMap[examId];
    if (!existing) return this.getAllProgress();
    this.progressMap = {
      ...this.progressMap,
      [examId]: {
        ...existing,
        notes,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    return this.getAllProgress();
  }

  public resetProgress(): Record<string, UserExamProgress> {
    this.progressMap = buildSeedProgressMap(this.seedExams);
    return this.getAllProgress();
  }
}
