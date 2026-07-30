# Graph Report - Sportvault-coach  (2026-07-30)

## Corpus Check
- 254 files · ~97,759 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1426 nodes · 3240 edges · 133 communities (82 shown, 51 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.76)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dbbe873a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dashboard/queries.ts
- ExerciseList.tsx
- workout-history.ts
- [id]/programs/page.tsx
- ProgramSettingsStrip.tsx
- compilerOptions
- [id]/page.tsx
- SessionDetail.tsx
- ClientSummaryTable.tsx
- Cache Components (Next.js 16+)
- format.ts
- ClientProfileHeader.tsx
- Self-Hosting Next.js
- components.json
- WorkoutPlanner.tsx
- createServerSupabaseClient
- Next.js Best Practices
- createClient
- sessions/queries.ts
- Metadata
- build-workbook.ts
- index.ts
- cn
- Parallel & Intercepting Routes
- dependencies
- devDependencies
- schema.ts
- Data Patterns
- Writing Guidelines for Postgres References
- NotificationBell.tsx
- Bundling
- next-best-practices/SKILL.md
- Supabase
- WorkoutBuilder.tsx
- Available Tools
- @supabase/ssr
- Error Handling
- File Conventions
- SessionHistoryList.tsx
- Font Optimization
- assertSupabaseEnv
- analytics/page.tsx
- CoachActivityFeed.tsx
- 20260604_coach_system.sql
- Async Params and SearchParams
- Functions
- Common Causes and Fixes
- Image Optimization
- Route Handlers
- Scripts
- Section Definitions
- skeleton.tsx
- DashboardWeeklyChart.tsx
- AttentionClientsList.tsx
- package.json
- client-analytics/queries.ts
- PlanningHistoryPanel.tsx
- WorkoutHistoryTimeline.tsx
- Detection Rules
- Runtime Selection
- Supabase Postgres Best Practices
- 20260605_add_notes_to_exercises_and_sets.sql
- [1.2.0](https://github.com/supabase/agent-skills/compare/v1.1.1...v1.2.0) (2026-06-02)
- [0.1.3](https://github.com/supabase/agent-skills/compare/v0.1.2...v0.1.3) (2026-06-02)
- README.md
- app/layout.tsx
- Upgrade Next.js
- AGENTS.md
- advanced-full-text-search.md
- advanced-jsonb-indexing.md
- conn-idle-timeout.md
- conn-limits.md
- conn-pooling.md
- conn-prepared-statements.md
- data-batch-inserts.md
- data-n-plus-one.md
- data-pagination.md
- data-upsert.md
- lock-advisory.md
- lock-deadlock-prevention.md
- lock-short-transactions.md
- lock-skip-locked.md
- monitor-explain-analyze.md
- monitor-pg-stat-statements.md
- monitor-vacuum-analyze.md
- query-composite-indexes.md
- query-covering-indexes.md
- query-index-types.md
- query-missing-indexes.md
- query-partial-indexes.md
- schema-constraints.md
- schema-data-types.md
- schema-foreign-key-indexes.md
- schema-lowercase-identifiers.md
- schema-partitioning.md
- schema-primary-keys.md
- security-privileges.md
- security-rls-basics.md
- security-rls-performance.md
- _template.md
- ExerciseSessionTimeline.tsx
- client-analytics/progress.ts
- @dnd-kit/sortable
- eslint.config.mjs
- framer-motion
- Sportvault Coach — Design System
- next.config.ts
- InviteClientDialog.tsx
- shadcn
- supabase.ts
- button.tsx
- postcss.config.mjs
- 20260608120000_workout_update_metadata.sql
- 20260604_handle_coach_registration.sql
- 20260606120000_coach_managed_workouts.sql
- ActiveProgramCard.tsx
- DevelopmentHero.tsx
- next
- recharts
- load.ts
- utils.ts
- read-sheet.ts
- AuthForm.tsx
- set-blocks.ts
- StepperNumberInput.tsx
- clsx
- @dnd-kit/core
- exceljs
- lucide-react

## God Nodes (most connected - your core abstractions)
1. `cn()` - 178 edges
2. `Button()` - 49 edges
3. `createServerSupabaseClient` - 39 edges
4. `createClient()` - 29 edges
5. `getClientAnalytics()` - 26 edges
6. `getDashboardData()` - 23 edges
7. `Card()` - 21 edges
8. `CardContent()` - 21 edges
9. `Next.js Best Practices` - 20 edges
10. `getServerUser` - 19 edges

## Surprising Connections (you probably didn't know these)
- `AuthForm()` --references--> `react`  [EXTRACTED]
  src/components/auth/AuthForm.tsx → package.json
- `ResetPasswordForm()` --references--> `react`  [EXTRACTED]
  src/components/auth/ResetPasswordForm.tsx → package.json
- `TableCell()` --references--> `react`  [EXTRACTED]
  src/components/ui/table.tsx → package.json
- `TableHead()` --references--> `react`  [EXTRACTED]
  src/components/ui/table.tsx → package.json
- `SortableHead()` --calls--> `cn()`  [EXTRACTED]
  src/components/dashboard/ClientSummaryTable.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (133 total, 51 thin omitted)

### Community 0 - "dashboard/queries.ts"
Cohesion: 0.16
Nodes (23): ClientOverviewPage(), buildProgramContextMap(), ClientProgramContext, computePortfolioCompliance(), getPlannedSessionsThisWeek(), isProgramStuck(), SessionForCompliance, buildWeeklyMetrics() (+15 more)

### Community 1 - "ExerciseList.tsx"
Cohesion: 0.23
Nodes (12): Props, adjustCollapsedForCycleLength(), buildDefaultCollapsedWeeks(), ExerciseList(), Props, pruneCollapsedWeeks(), ExerciseNameAutocomplete(), Props (+4 more)

### Community 2 - "workout-history.ts"
Cohesion: 0.21
Nodes (18): buildCycleRunGroups(), buildExerciseHistory(), buildInferredCycleWeekBySession(), buildSessionNotesById(), buildWorkoutHistoryData(), computeVolumeChangePercent(), enrichSessionsWithVolumeChange(), groupRunByWeeks() (+10 more)

### Community 3 - "[id]/programs/page.tsx"
Cohesion: 0.15
Nodes (19): ClientProgramsPage(), ProgramsPage(), ClientProgramCard(), WorkoutUpdateMeta(), WorkoutUpdateMetaProps, computeAverageWorkoutDurationSeconds(), estimateSetDurationSeconds(), estimateSetWorkSeconds() (+11 more)

### Community 4 - "ProgramSettingsStrip.tsx"
Cohesion: 0.17
Nodes (17): SelectContent(), SelectGroup(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton(), SelectSeparator(), SelectTrigger() (+9 more)

### Community 5 - "compilerOptions"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+20 more)

### Community 6 - "[id]/page.tsx"
Cohesion: 0.17
Nodes (23): E1RMChartProps, E1RMDataPoint, VolumeChartProps, VolumeDataPoint, AdherenceSummaryCompact(), ComplianceChart(), ComplianceChartProps, LoadCharts() (+15 more)

### Community 7 - "SessionDetail.tsx"
Cohesion: 0.17
Nodes (16): RpeBadge(), RpeBadgeProps, RpeKpiCard(), RpeKpiCardProps, sizeClasses, AthleteNoteBlock(), SessionDetail(), SessionDetailProps (+8 more)

### Community 8 - "ClientSummaryTable.tsx"
Cohesion: 0.10
Nodes (27): react, react, ClientSummaryTable(), ClientSummaryTableProps, ComplianceCell(), formatRelativeDate(), getMobileCardHighlight(), getRowHighlight() (+19 more)

### Community 9 - "Cache Components (Next.js 16+)"
Cohesion: 0.07
Nodes (26): 1. Static (Auto-Prerendered), 2. Cached (`use cache`), 3. Dynamic (Suspense), Built-in Profiles, Cache Components (Next.js 16+), Cache Invalidation, Cache Key Generation, Cache Profiles (+18 more)

### Community 10 - "format.ts"
Cohesion: 0.18
Nodes (17): SingleSessionPage(), ExerciseSessionSetRow, fetchClientExerciseOptions(), fetchExerciseSessionHistory(), normalizeExerciseKey(), RawExerciseRow, SupabaseClient, countExercises() (+9 more)

### Community 11 - "ClientProfileHeader.tsx"
Cohesion: 0.14
Nodes (18): ClientProfileHeader(), ClientProfileHeaderProps, experienceLabels, statusConfig, MobileSidebar(), Sidebar(), PulsingLogo(), PulsingLogoProps (+10 more)

### Community 12 - "Self-Hosting Next.js"
Cohesion: 0.09
Nodes (22): Build-time vs Runtime, Docker Compose, Docker Deployment, Dockerfile, Environment Variables, Health Check Endpoint, Image Optimization, ISR and Cache Handlers (+14 more)

### Community 13 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 14 - "WorkoutPlanner.tsx"
Cohesion: 0.15
Nodes (16): Badge(), badgeVariants, ImportPreviewData, ImportPreviewDialog(), Props, PlanningHistoryNavState, Props, clampWidth() (+8 more)

### Community 15 - "createServerSupabaseClient"
Cohesion: 0.16
Nodes (20): ClientLayout(), generateMetadata(), WorkoutHistoryPage(), ClientsPage(), DashboardLayout(), DashboardPage(), getGreeting(), EditProgramPage() (+12 more)

### Community 16 - "Next.js Best Practices"
Cohesion: 0.10
Nodes (20): Async Patterns, Bundling, Data Patterns, Debug Tricks, Directives, Error Handling, File Conventions, Font Optimization (+12 more)

### Community 17 - "createClient"
Cohesion: 0.14
Nodes (16): ClientNotesDialog(), InviteClientDialog(), PendingInvitations(), DashboardEmptyStateProps, steps, AssignProgramDialog(), ClientProgramCardProps, DeleteClientProgramButton() (+8 more)

### Community 18 - "sessions/queries.ts"
Cohesion: 0.31
Nodes (10): NewClientProgramPage(), EditClientProgramPage(), ClientSessionsPage(), WorkoutPlanner(), fetchAthleteNoteSessionIds(), fetchNotedSessionIds(), formatSessionSummaries(), fetchClientSessionSummaries() (+2 more)

### Community 19 - "Metadata"
Cohesion: 0.11
Nodes (18): Avoid Duplicate Fetches, Basic OG Image, Custom Fonts, Dynamic Metadata, Dynamic OG Image, File Naming, Important Rules, Important: Server Components Only (+10 more)

### Community 20 - "build-workbook.ts"
Cohesion: 0.13
Nodes (26): ExportBody, POST(), WorkoutBuilderProps, addGuideSheet(), addHistorySetsSheet(), addPlanSheet(), addSessionsSheet(), buildProgramWorkbook() (+18 more)

### Community 21 - "index.ts"
Cohesion: 0.11
Nodes (19): CycleProgressChartProps, PendingInvitation, formatVolume(), VolumeSpikeBanner(), VolumeSpikeBannerProps, DashboardData, CooldownData, CycleProgressPoint (+11 more)

### Community 22 - "cn"
Cohesion: 0.10
Nodes (32): ClientStatus, ClientStatusMenu(), AvatarBadge(), AvatarGroup(), AvatarGroupCount(), AvatarImage(), CardAction(), DropdownMenu() (+24 more)

### Community 23 - "Parallel & Intercepting Routes"
Cohesion: 0.11
Nodes (17): 1. Missing `default.tsx` → 404 on Refresh, 2. Modal Persists After Navigation, 3. Nested Parallel Routes Need Defaults Too, 4. Intercepted Route Shows Wrong Content, 5. TypeScript Errors with `params`, Common Gotchas, Complete Example: Photo Gallery Modal, File Structure (+9 more)

### Community 24 - "dependencies"
Cohesion: 0.12
Nodes (17): @base-ui/react, class-variance-authority, date-fns, @dnd-kit/utilities, dependencies, @base-ui/react, class-variance-authority, date-fns (+9 more)

### Community 25 - "devDependencies"
Cohesion: 0.11
Nodes (19): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, tsx (+11 more)

### Community 26 - "schema.ts"
Cohesion: 0.14
Nodes (21): buildColumnMap(), cell(), ColumnMap, exerciseKey(), ParsePlanResult, parsePlanRows(), parseRow(), RawPlanRow (+13 more)

### Community 27 - "Data Patterns"
Cohesion: 0.12
Nodes (15): Avoiding Data Waterfalls, Client Component Data Fetching, Data Patterns, Decision Tree, Option 1: Pass from Server Component (Preferred), Option 2: Fetch on Mount (When Necessary), Option 3: Server Action for Reads (Works But Not Ideal), Pattern 1: Server Components (Preferred for Reads) (+7 more)

### Community 28 - "Writing Guidelines for Postgres References"
Cohesion: 0.12
Nodes (15): 1. Concrete Transformation Patterns, 2. Error-First Structure, 3. Quantified Impact, 4. Self-Contained Examples, 5. Semantic Naming, Code Example Standards, Comments, Impact Level Guidelines (+7 more)

### Community 29 - "NotificationBell.tsx"
Cohesion: 0.21
Nodes (12): markNotificationsSeen(), NewWorkoutsBanner(), NewWorkoutsBannerProps, NotificationBell(), NotificationBellProps, Popover(), PopoverContent(), PopoverDescription() (+4 more)

### Community 30 - "Bundling"
Cohesion: 0.13
Nodes (14): Bundle Analysis, Bundling, Common Problematic Packages, CSS Imports, Error Signs, Error Signs, ESM/CommonJS Issues, Migrating from Webpack to Turbopack (+6 more)

### Community 31 - "next-best-practices/SKILL.md"
Cohesion: 0.14
Nodes (10): Directives, Next.js Directive, React Directives, `'use cache'`, `'use client'`, `'use server'`, Quick Reference, Suspense Boundaries (+2 more)

### Community 32 - "Supabase"
Cohesion: 0.13
Nodes (12): Fix suggestion, Source, What happened, Skill Feedback, Steps, Core Principles, Making and Committing Schema Changes, Reference Guides (+4 more)

### Community 33 - "WorkoutBuilder.tsx"
Cohesion: 0.15
Nodes (19): ExercisePickerProps, WorkoutHistoryTimelineProps, Props, WorkoutBuilderHandle, ExerciseOption, AddWeekMode, ApplyExerciseFromHistoryPayload, ApplyWorkoutFromHistoryPayload (+11 more)

### Community 34 - "Available Tools"
Cohesion: 0.15
Nodes (12): Available Tools, Debug Tricks, Example: Get Errors, `get_errors`, `get_logs`, `get_page_metadata`, `get_project_metadata`, `get_routes` (+4 more)

### Community 36 - "Error Handling"
Cohesion: 0.17
Nodes (11): Auth Errors, Error Boundaries, Error Handling, Error Hierarchy, `error.tsx`, `global-error.tsx`, Not Found, `not-found.tsx` (+3 more)

### Community 37 - "File Conventions"
Cohesion: 0.17
Nodes (11): File Conventions, File Conventions Reference, Intercepting Routes, Middleware / Proxy, Next.js 14-15: `middleware.ts`, Next.js 16+: `proxy.ts`, Parallel Routes, Private Folders (+3 more)

### Community 38 - "SessionHistoryList.tsx"
Cohesion: 0.25
Nodes (17): buildFilterOptions(), CompactSessionRow(), filterSessions(), FilterValue, getAvailableYears(), groupByMonth(), SessionHistoryList(), formatDateFi() (+9 more)

### Community 39 - "Font Optimization"
Cohesion: 0.18
Nodes (11): Common Mistakes, Display Strategy, Don't Use Manual Font Links, Font in Specific Components, Font Optimization, Font Weights and Styles, Google Fonts, Local Fonts (+3 more)

### Community 40 - "assertSupabaseEnv"
Cohesion: 0.36
Nodes (7): GET(), GET(), assertSupabaseEnv(), getSupabaseAnonKey(), getSupabaseUrl(), config, proxy()

### Community 41 - "analytics/page.tsx"
Cohesion: 0.14
Nodes (14): ClientAnalyticsPage(), E1RMChart(), AdherenceSummaryCard(), AdherenceSummaryCardProps, AdherenceSummaryCompactProps, CycleProgressChart(), ExerciseProgressTable(), ExerciseProgressTableProps (+6 more)

### Community 42 - "CoachActivityFeed.tsx"
Cohesion: 0.16
Nodes (13): PersonalRecordsTimeline(), PersonalRecordsTimelineProps, CoachActivityFeed(), CoachActivityFeedProps, getInitials(), RecentPrsCardProps, SessionNoteIcons(), SessionNoteIconsProps (+5 more)

### Community 43 - "20260604_coach_system.sql"
Cohesion: 0.25
Nodes (7): coach_clients, coach_exercise_notes, coach_invitations, coach_profiles, coach_program_assignments, coach_session_notes, user_profiles

### Community 44 - "Async Params and SearchParams"
Cohesion: 0.20
Nodes (9): Async Cookies and Headers, Async Params and SearchParams, Async Patterns, generateMetadata, Migration Codemod, Pages and Layouts, Route Handlers, SearchParams (+1 more)

### Community 45 - "Functions"
Cohesion: 0.20
Nodes (9): After Response, Common Examples, Functions, Generate Functions, Navigation, Navigation Hooks (Client), Request/Response, Server Functions (+1 more)

### Community 46 - "Common Causes and Fixes"
Cohesion: 0.20
Nodes (9): Browser-only APIs, Common Causes and Fixes, Date/Time Rendering, Debugging, Error Signs, Hydration Errors, Invalid HTML Nesting, Random Values or IDs (+1 more)

### Community 47 - "Image Optimization"
Cohesion: 0.20
Nodes (9): Always Use next/image, Blur Placeholder, Common Mistakes, Image Optimization, Priority Loading, Remote Images Configuration, Required Props, Responsive Images (+1 more)

### Community 48 - "Route Handlers"
Cohesion: 0.20
Nodes (9): Basic Usage, Dynamic Route Handlers, Environment Behavior, GET Handler Conflicts with page.tsx, Request Helpers, Response Helpers, Route Handlers, Supported Methods (+1 more)

### Community 49 - "Scripts"
Cohesion: 0.20
Nodes (9): Don't Put Script in Head, Google Analytics, Google Tag Manager, Inline Scripts Need ID, Loading Strategies, Other Third-Party Scripts, Quick Reference, Scripts (+1 more)

### Community 50 - "Section Definitions"
Cohesion: 0.20
Nodes (9): 1. Query Performance (query), 2. Connection Management (conn), 3. Security & RLS (security), 4. Schema Design (schema), 5. Concurrency & Locking (lock), 6. Data Access Patterns (data), 7. Monitoring & Diagnostics (monitor), 8. Advanced Features (advanced) (+1 more)

### Community 52 - "DashboardWeeklyChart.tsx"
Cohesion: 0.29
Nodes (9): RpeTrendChartProps, CHART_CONFIG, DashboardWeeklyChart(), DashboardWeeklyChartProps, formatValue(), formatYAxis(), getWeekTrend(), WeeklyChartVariant (+1 more)

### Community 53 - "AttentionClientsList.tsx"
Cohesion: 0.16
Nodes (18): ClientAttentionBanner(), ClientAttentionBannerProps, getDetailText(), AttentionBanner(), AttentionBannerProps, getAttentionHref(), AttentionClientsList(), AttentionClientsListProps (+10 more)

### Community 54 - "package.json"
Cohesion: 0.22
Nodes (8): name, private, scripts, build, dev, lint, start, version

### Community 55 - "client-analytics/queries.ts"
Cohesion: 0.19
Nodes (21): buildAdherenceSummary(), buildPrescriptionMap(), computeSessionExerciseE1RM(), emptyAdherence(), PrescriptionMap, buildComplianceHistory(), buildCycleProgress(), buildScheduledByWeek() (+13 more)

### Community 56 - "PlanningHistoryPanel.tsx"
Cohesion: 0.18
Nodes (18): RecentActivityFeedProps, ExercisePicker(), SessionHistoryListProps, WorkoutProgramPicker(), WorkoutProgramPickerProps, getInitialWorkoutId(), PlanningHistoryPanel(), PlanningHistoryPanelProps (+10 more)

### Community 57 - "WorkoutHistoryTimeline.tsx"
Cohesion: 0.17
Nodes (13): buildSessionWeightChangePercent(), ExerciseFilter, ExerciseHistoryTable(), filterOptions, getSessionBlockIndex(), hasMultiWeekProgram(), isFirstRowOfSession(), WorkoutHistoryTimeline() (+5 more)

### Community 58 - "Detection Rules"
Cohesion: 0.29
Nodes (6): 1. Async Client Components Are Invalid, 2. Non-Serializable Props to Client Components, 3. Server Actions Are the Exception, Detection Rules, Quick Reference, RSC Boundaries

### Community 59 - "Runtime Selection"
Cohesion: 0.29
Nodes (6): Detection, Edge Runtime, Node.js Runtime (Default), Runtime Selection, Use Node.js Runtime by Default, When to Use Each

### Community 60 - "Supabase Postgres Best Practices"
Cohesion: 0.33
Nodes (5): How to Use, References, Rule Categories by Priority, Supabase Postgres Best Practices, When to Apply

### Community 61 - "20260605_add_notes_to_exercises_and_sets.sql"
Cohesion: 0.60
Nodes (4): insert_workout_with_children(), public.exercise_sets, public.exercises, upsert_workout_details()

### Community 62 - "[1.2.0](https://github.com/supabase/agent-skills/compare/v1.1.1...v1.2.0) (2026-06-02)"
Cohesion: 0.40
Nodes (4): [1.2.0](https://github.com/supabase/agent-skills/compare/v1.1.1...v1.2.0) (2026-06-02), Bug Fixes, Changelog, Features

### Community 63 - "[0.1.3](https://github.com/supabase/agent-skills/compare/v0.1.2...v0.1.3) (2026-06-02)"
Cohesion: 0.40
Nodes (4): [0.1.3](https://github.com/supabase/agent-skills/compare/v0.1.2...v0.1.3) (2026-06-02), Bug Fixes, Changelog, Features

### Community 64 - "README.md"
Cohesion: 0.40
Nodes (4): Deploy on Vercel, Getting Started, Learn More, sportvault-coach

### Community 65 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): inter, metadata, viewport

### Community 100 - "ExerciseSessionTimeline.tsx"
Cohesion: 0.33
Nodes (8): ExerciseSessionTimeline(), ExerciseSessionTimelineProps, SessionCycleBadge(), SessionCycleBadgeProps, WeekBadge(), ExerciseSessionBlock, ExerciseSessionHistoryData, formatCycleWeekLabel()

### Community 101 - "client-analytics/progress.ts"
Cohesion: 0.17
Nodes (19): AnalyticsSessionExercise, AnalyticsWorkoutSet, calculateE1RM(), getExerciseE1RMTrend(), getWeeklyVolumeTrend(), getWeekNumber(), WorkoutSessionWithSets, buildExerciseProgressTable() (+11 more)

### Community 105 - "Sportvault Coach — Design System"
Cohesion: 0.15
Nodes (12): Kaaviot, Kultainen sääntö, Numerohierarkia taulukoissa, Pinta- ja viivaskaala, RPE, Saavutettavuus, Semanttinen datapaletti, Sportvault Coach — Design System (+4 more)

### Community 107 - "InviteClientDialog.tsx"
Cohesion: 0.25
Nodes (13): ClientNotesDialogProps, AssignProgramDialogProps, Dialog(), DialogContent(), DialogDescription(), DialogFooter(), DialogHeader(), DialogOverlay() (+5 more)

### Community 109 - "supabase.ts"
Cohesion: 0.18
Nodes (10): CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, Json, Tables (+2 more)

### Community 110 - "button.tsx"
Cohesion: 0.19
Nodes (12): CoachNoteEditor(), CoachNoteEditorProps, Button(), buttonVariants, Textarea(), ExerciseItem(), SetBlockRow(), CycleWeekStyle (+4 more)

### Community 119 - "ActiveProgramCard.tsx"
Cohesion: 0.22
Nodes (11): ActiveProgramCard(), ActiveProgramCardProps, CycleWeekIndicator(), CycleWeekIndicatorProps, WorkoutHistoryHero(), WorkoutHistoryHeroProps, ProgramCycleStatus, getWorkoutTypeConfig() (+3 more)

### Community 120 - "DevelopmentHero.tsx"
Cohesion: 0.33
Nodes (7): DevelopmentHero(), DevelopmentHeroProps, formatPercent(), trendFromSummary(), KpiCard(), KpiCardProps, DevelopmentSummary

### Community 123 - "load.ts"
Cohesion: 0.20
Nodes (16): detectVolumeSpike(), averageWeeklyRpe(), buildLoadMetrics(), computeAcwr(), computeAvgIntensity(), computeVolumeChangePercent(), SessionLike, ATTENTION_PRIORITY (+8 more)

### Community 124 - "utils.ts"
Cohesion: 0.21
Nodes (6): OnboardingForm(), ResetPasswordForm(), PERIODS, PeriodSelector(), Input(), Label()

### Community 125 - "read-sheet.ts"
Cohesion: 0.31
Nodes (9): RFC-4180, POST(), cellToString(), detectDelimiter(), parseCsv(), readSheetRows(), readXlsxRows(), stripBom() (+1 more)

### Community 126 - "AuthForm.tsx"
Cohesion: 0.29
Nodes (5): AuthForm(), AuthFormProps, formatAuthError(), getUrlAuthError(), getSiteUrl()

### Community 127 - "set-blocks.ts"
Cohesion: 0.35
Nodes (8): appendWeekToExercises(), buildBlocksForWeek(), cloneBlocksForWeek(), createEmptyExerciseSetBlocks(), createEmptySetBlock(), fillMissingWeeks(), hasDataBeyondWeek(), trimExercisesToWeeks()

### Community 128 - "StepperNumberInput.tsx"
Cohesion: 0.50
Nodes (7): formatValue(), getDecimalPlaces(), parseNumericValue(), roundToStep(), sanitizeNumericInput(), StepperNumberInput(), StepperNumberInputProps

## Knowledge Gaps
- **497 isolated node(s):** `user_profiles`, `coach_profiles`, `coach_clients`, `coach_session_notes`, `coach_exercise_notes` (+492 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **51 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `dashboard/queries.ts`, `ExerciseList.tsx`, `StepperNumberInput.tsx`, `[id]/programs/page.tsx`, `ProgramSettingsStrip.tsx`, `[id]/page.tsx`, `SessionDetail.tsx`, `ClientSummaryTable.tsx`, `ClientProfileHeader.tsx`, `WorkoutPlanner.tsx`, `createServerSupabaseClient`, `createClient`, `sessions/queries.ts`, `NotificationBell.tsx`, `SessionHistoryList.tsx`, `analytics/page.tsx`, `CoachActivityFeed.tsx`, `skeleton.tsx`, `DashboardWeeklyChart.tsx`, `AttentionClientsList.tsx`, `PlanningHistoryPanel.tsx`, `WorkoutHistoryTimeline.tsx`, `ExerciseSessionTimeline.tsx`, `InviteClientDialog.tsx`, `button.tsx`, `ActiveProgramCard.tsx`, `DevelopmentHero.tsx`, `utils.ts`, `AuthForm.tsx`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `clsx`, `@dnd-kit/core`, `exceljs`, `lucide-react`, `@supabase/ssr`, `@dnd-kit/sortable`, `framer-motion`, `ClientSummaryTable.tsx`, `shadcn`, `package.json`, `next`, `recharts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Why does `react` connect `ClientSummaryTable.tsx` to `dependencies`, `utils.ts`, `AuthForm.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **What connects `user_profiles`, `coach_profiles`, `coach_clients` to the rest of the system?**
  _497 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `[id]/programs/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14624505928853754 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Should `ClientSummaryTable.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09885057471264368 - nodes in this community are weakly interconnected._