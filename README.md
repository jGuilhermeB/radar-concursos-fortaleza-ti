# RadarConcursos Fortaleza · TI (Next.js 15 + React 19 + TypeScript + SOLID)

Aplicação web construída em **Next.js 15**, **React 19**, **TypeScript (`strict: true`)** e **Tailwind CSS v4** em tema claro editorial (`#ffffff` / `#f8fafc` / `#f1f5f9`), consolidando todo o fluxo das conversas *"Criação de Habilidade de Concursos"* e *"Mapeamento de Concursos Cearenses"* com filtro geográfico estrito para provas aplicadas em **Fortaleza (CE)**, Nível Médio/Técnico e Superior em TI.

## Funcionalidades Principais

- **Filtro Geográfico Estrito — Fortaleza (CE)**: contempla exclusivamente editais municipais de Fortaleza/RMF, estaduais do Ceará com prova na capital e federais/nacionais com aplicação nas 27 capitais (excluindo certames exclusivos de outros estados).
- **Faixa de Plantão de Isenções & 4 Cards KPI Clicáveis**: acesso imediato aos links oficiais dos 5 editais abertos (`BACEN Técnico`, `BACEN Auditor`, `ANPD`, `Receita Federal`, `FAB EAGS 2028`) e filtragem direta com 1 clique.
- **Abas Individuais por Órgão (`Ficha por Órgão`)**: navegação sequencial (`Anterior` / `Próximo`), banca atual/cotada/a definir, histórico de anos anteriores, provas passadas, materiais de estudo e checklist pessoal persistido em `localStorage`.
- **Seção `Cargos & Escolaridade` em Ordem Numérica Crescente**: `Perfil 1` a `Perfil 4` (BACEN Auditor), `Cargo 1`, `Cargo 3`, `Cargo 4` (ANPD), além da barra suave **Alternar Escolaridade nesta Aba** (`Médio / Técnico` ↔ `Ensino Superior`) com vínculo cruzado entre BACEN Técnico e BACEN Auditor e filtragem in-place para certames com dois níveis.
- **Central de Isenções, Calendário, Favoritos & CSV**: alertas prioritários (incluindo janela curta do BACEN `04/01–06/01/2027`), estágios de estudo, exportação CSV UTF-8 BOM e painel da skill `concursos` (rotinas `12:00` e `20:00` BRT).

## Arquitetura SOLID em 5 Camadas (`src/`)

- **S — Single Responsibility Principle (`src/application/services/`)**:
  - `RadarMetricsService`: calcula dinamicamente todos os KPIs e distribuições por esfera, status e escolaridade diretamente a partir do dataset ativo.
  - `RoleOrderingService`: ordena perfis e cargos em ordem numérica crescente (`Perfil 1..4`, `Cargo 1/3/4`) e filtra cargos por nível de escolaridade dentro da aba.
  - `ExemptionAlertService`: classifica janelas de isenção (`Aberta`, `Iminente`, `A Definir`) destacando prazos curtos críticos.
  - `ExamCsvExporter`: exporta editais filtrados ou favoritos para CSV UTF-8 BOM compatível com Excel.
- **O — Open/Closed Principle (`src/application/strategies/`)**:
  - `ExamFilterStrategy` implementa `IExamFilterStrategy`, permitindo expandir critérios combinados de filtragem e ordenação (busca, status, escolaridade, esfera, isenções abertas e filtro estrito Fortaleza) sem modificar os componentes React.
- **L — Liskov Substitution Principle (`src/infrastructure/repositories/`)**:
  - `LocalStorageExamProgressRepository` e `InMemoryExamProgressRepository` implementam `IExamRepository` de forma totalmente intercambiável (com fallback seguro para SSR).
- **I — Interface Segregation Principle (`src/domain/interfaces/index.ts`)**:
  - Contratos enxutos e especializados: `IExamRepository`, `IExamFilterStrategy`, `IExemptionAlertService`, `IRadarMetricsCalculator`, `IRoleOrderingService` e `IExamCsvExporter`.
- **D — Dependency Inversion Principle (`src/presentation/context/RadarContext.tsx`)**:
  - `RadarProvider` injeta todas as abstrações de domínio nos componentes React (`Header`, `ExemptionAlertStrip`, `KpiCardsRow`, `ExamRadarView`, `ExamDetailSheet`, `ExemptionCenterView`, `CalendarView`, `FavoritesView`, `PanoramaSkillView`), desacoplando a interface de detalhes de `localStorage` e algoritmos concretos.

## Como executar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.
