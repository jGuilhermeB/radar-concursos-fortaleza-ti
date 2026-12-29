export type ExamStatus = "Edital Aberto" | "Perto de Sair" | "Previsto 2027";

export type EducationLevel = "Médio / Técnico" | "Ensino Superior";

export type ExamSphere =
  | "Federal / Nacional"
  | "Estadual (CE)"
  | "Municipal (Fortaleza / RMF)";

export type ExemptionWindowStatus =
  | "Aberta"
  | "Iminente"
  | "Encerrada"
  | "A Definir";

export type StudyStage =
  | "Monitorando"
  | "Edital Lido"
  | "Isenção Solicitada"
  | "Inscrito"
  | "Estudando";

export type RadarTabId =
  | "radar"
  | "orgao"
  | "isencoes"
  | "calendario"
  | "favoritos"
  | "panorama";

export type SortOption = "priority" | "salary" | "deadline" | "name";

export type ViewMode = "cards" | "table";

export interface ExamRoleDetail {
  id: string;
  orderNumber: number;
  codeLabel: string;
  title: string;
  educationLevel: EducationLevel;
  vacancies: string;
  salary: string;
  salaryNumeric: number;
  requirements: string;
  technologistAlert?: string;
  ageLimitAlert?: string;
  duties: string[];
  examTopics: string[];
  workload: string;
}

export interface ExemptionCriteria {
  windowStatus: ExemptionWindowStatus;
  startDate: string;
  endDate: string;
  feeAmount: string;
  shortWindowWarning?: string;
  eligibleProfiles: string[];
  requiredDocuments: string[];
  legalBasis: string;
}

export interface StudyResourceLink {
  label: string;
  url: string;
  kind: "edital" | "provas" | "material" | "noticia";
}

export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface PublicExam {
  id: string;
  organName: string;
  shortName: string;
  sphere: ExamSphere;
  status: ExamStatus;
  banca: string;
  bancaStatus: "Contratada / Definida" | "Autorizada / Cotada" | "Comissão Formada" | "A Definir";
  provasEmFortaleza: true;
  localProvaFortaleza: string;
  lotacao: string;
  educationLevels: EducationLevel[];
  totalVacanciesLabel: string;
  salaryRangeLabel: string;
  maxSalaryNumeric: number;
  registrationPeriod: string;
  registrationDeadlineSort: string;
  examDate: string;
  examShiftAlert?: string;
  officialEditalUrl: string;
  officialEditalLabel: string;
  crossLinkedExamId?: string;
  crossLinkedExamLabel?: string;
  previousEditionsYears: number[];
  lastOccurrenceNote: string;
  summary: string;
  priorityRank: number;
  roles: ExamRoleDetail[];
  exemption: ExemptionCriteria;
  studyResources: StudyResourceLink[];
  defaultChecklist: ChecklistItem[];
}

export interface UserExamProgress {
  examId: string;
  isFavorite: boolean;
  isMonitoringExemption: boolean;
  studyStage: StudyStage;
  checklist: ChecklistItem[];
  notes: string;
  updatedAt: string;
}

export interface ExamFilterCriteria {
  search: string;
  status: ExamStatus | "ALL";
  educationLevel: EducationLevel | "ALL";
  sphere: ExamSphere | "ALL";
  onlyOpenExemptions: boolean;
  onlyFortalezaStrict: boolean;
  sortBy: SortOption;
}

export interface RadarMetrics {
  totalFortalezaExams: number;
  openEditalsCount: number;
  activeOrImminentExemptionsCount: number;
  nearReleaseCount: number;
  predicted2027Count: number;
  mediumTechSupportedCount: number;
  superiorSupportedCount: number;
  favoritesCount: number;
  monitoredExemptionsCount: number;
  bySphere: Record<ExamSphere, number>;
  byStatus: Record<ExamStatus, number>;
}

export interface ExemptionAlertItem {
  examId: string;
  shortName: string;
  organName: string;
  windowStatus: ExemptionWindowStatus;
  startDate: string;
  endDate: string;
  feeAmount: string;
  urgencyLevel: "critica" | "aberta" | "iminente" | "monitorada";
  message: string;
  officialEditalUrl: string;
}

export interface SkillAlertConfig {
  skillName: string;
  taskTitle: string;
  referenceDateLabel: string;
  timezone: string;
  dailySchedules: string[];
  geographicRule: string;
  excludedOutOfStateExamples: string[];
  educationFocus: string;
  exemptionPriorityRule: string;
  description: string;
}
