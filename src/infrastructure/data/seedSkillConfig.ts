import type { SkillAlertConfig } from "@/domain/entities/types";

export const SEED_SKILL_CONFIG: SkillAlertConfig = {
  skillName: "concursos",
  taskTitle: "Alertar isenções e concursos Fortaleza TI",
  referenceDateLabel: "28/12/2026",
  timezone: "America/Fortaleza (BRT)",
  dailySchedules: ["12:00 (Meio-dia)", "20:00 (Noite)"],
  geographicRule:
    "Somente concursos com aplicação de provas em Fortaleza (CE): municipais de Fortaleza/RMF, estaduais do Ceará com prova na capital e federais/nacionais com prova nas 27 capitais.",
  excludedOutOfStateExamples: [
    "MP-PE (provas apenas em Pernambuco)",
    "SEFAZ-BA (provas apenas na Bahia)",
    "DPE-PB (provas em João Pessoa/PB)",
    "CRC-PE (provas em Recife/PE)",
    "Câmara de Petrolina-PE & Pref. Jurema-PE",
    "Câmara de Morrinhos-CE / Pref. Solonópole-CE (interior do CE, fora de Fortaleza/RMF)",
  ],
  educationFocus:
    "Nível Médio (geral, administrativo e técnico em Informática/Administração/Eletrônica) e Ensino Superior em TI / qualquer área (incl. Tecnólogo quando aceito pelo edital).",
  exemptionPriorityRule:
    "Prioridade máxima para abertura e encerramento de janelas de isenção da taxa de inscrição (CadÚnico, doador de medula óssea / Redome e legislação estadual/municipal do CE e Fortaleza).",
  description:
    "Monitora, pesquisa e consolida concursos públicos com provas aplicadas em Fortaleza (Ceará) para nível médio e superior em TI, com acompanhamento prioritário de períodos de isenção da taxa e prazos de inscrição.",
};
