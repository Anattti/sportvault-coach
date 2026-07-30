# Graph Report - Sportvault-coach  (2026-07-30)

## Corpus Check
- 254 files · ~99,019 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1443 nodes · 3271 edges · 119 communities (68 shown, 51 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.76)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dbbe873a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dashboard/queries.ts
- WorkoutBuilder.tsx
- AttentionClientsList.tsx
- [id]/programs/page.tsx
- cn
- compilerOptions
- card.tsx
- SessionDetail.tsx
- ClientSummaryTable.tsx
- Cache Components (Next.js 16+)
- navigation.ts
- Self-Hosting Next.js
- components.json
- WorkoutPlanner.tsx
- [id]/page.tsx
- Next.js Best Practices
- createClient
- Metadata
- index.ts
- Topbar.tsx
- Parallel & Intercepting Routes
- dependencies
- devDependencies
- build-workbook.ts
- Data Patterns
- Writing Guidelines for Postgres References
- NotificationBell.tsx
- Bundling
- next-best-practices/SKILL.md
- Supabase
- Available Tools
- @supabase/ssr
- Error Handling
- File Conventions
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
- ClientAttentionBanner.tsx
- package.json
- PlanningHistoryPanel.tsx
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
- @dnd-kit/sortable
- eslint.config.mjs
- framer-motion
- Sportvault Coach — Design System
- next.config.ts
- button.tsx
- shadcn
- supabase.ts
- SetBlockRow.tsx
- postcss.config.mjs
- 20260608120000_workout_update_metadata.sql
- 20260604_handle_coach_registration.sql
- 20260606120000_coach_managed_workouts.sql
- ActiveProgramCard.tsx
- next
- recharts
- utils.ts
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
- `ClientProfileHeaderProps` --references--> `CoachClient`  [EXTRACTED]
  src/components/clients/ClientProfileHeader.tsx → src/types/index.ts

## Import Cycles
- None detected.

## Communities (119 total, 51 thin omitted)

### Community 0 - "dashboard/queries.ts"
Cohesion: 0.05
Nodes (85): PendingInvitation, formatVolume(), VolumeSpikeBanner(), VolumeSpikeBannerProps, AnalyticsSessionExercise, AnalyticsWorkoutSet, calculateE1RM(), detectVolumeSpike() (+77 more)

### Community 1 - "WorkoutBuilder.tsx"
Cohesion: 0.09
Nodes (45): ExportBody, ExerciseItem(), Props, adjustCollapsedForCycleLength(), buildDefaultCollapsedWeeks(), ExerciseList(), Props, pruneCollapsedWeeks() (+37 more)

### Community 2 - "AttentionClientsList.tsx"
Cohesion: 0.83
Nodes (3): AttentionClientsList(), getAttentionHref(), getDetailText()

### Community 3 - "[id]/programs/page.tsx"
Cohesion: 0.17
Nodes (16): ClientProgramsPage(), WorkoutUpdateMeta(), WorkoutUpdateMetaProps, computeAverageWorkoutDurationSeconds(), estimateSetDurationSeconds(), estimateSetWorkSeconds(), fetchAverageWorkoutDurations(), SetDurationRow (+8 more)

### Community 4 - "cn"
Cohesion: 0.14
Nodes (24): AdherenceSummaryCompact(), PERIODS, PeriodSelector(), CardAction(), CardFooter(), SelectContent(), SelectGroup(), SelectItem() (+16 more)

### Community 5 - "compilerOptions"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+20 more)

### Community 6 - "card.tsx"
Cohesion: 0.30
Nodes (14): E1RMChartProps, E1RMDataPoint, VolumeChartProps, VolumeDataPoint, Card(), CardContent(), CardDescription(), CardHeader() (+6 more)

### Community 7 - "SessionDetail.tsx"
Cohesion: 0.11
Nodes (23): DevelopmentHero(), DevelopmentHeroProps, formatPercent(), trendFromSummary(), KpiCard(), KpiCardProps, RpeBadge(), RpeBadgeProps (+15 more)

### Community 8 - "ClientSummaryTable.tsx"
Cohesion: 0.10
Nodes (27): react, react, ClientSummaryTable(), ClientSummaryTableProps, ComplianceCell(), formatRelativeDate(), getMobileCardHighlight(), getRowHighlight() (+19 more)

### Community 9 - "Cache Components (Next.js 16+)"
Cohesion: 0.07
Nodes (26): 1. Static (Auto-Prerendered), 2. Cached (`use cache`), 3. Dynamic (Suspense), Built-in Profiles, Cache Components (Next.js 16+), Cache Invalidation, Cache Key Generation, Cache Profiles (+18 more)

### Community 11 - "navigation.ts"
Cohesion: 0.18
Nodes (14): ClientProfileHeader(), MobileSidebar(), Sidebar(), PulsingLogo(), PulsingLogoProps, SheetClose(), dashboardNavItems, getClientTabIconClassName() (+6 more)

### Community 12 - "Self-Hosting Next.js"
Cohesion: 0.09
Nodes (22): Build-time vs Runtime, Docker Compose, Docker Deployment, Dockerfile, Environment Variables, Health Check Endpoint, Image Optimization, ISR and Cache Handlers (+14 more)

### Community 13 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 14 - "WorkoutPlanner.tsx"
Cohesion: 0.13
Nodes (17): Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetTrigger(), PlanningHistoryNavState (+9 more)

### Community 15 - "[id]/page.tsx"
Cohesion: 0.07
Nodes (63): POST(), POST(), ClientLayout(), ClientOverviewPage(), NewClientProgramPage(), EditClientProgramPage(), ClientSessionsPage(), SingleSessionPage() (+55 more)

### Community 16 - "Next.js Best Practices"
Cohesion: 0.10
Nodes (20): Async Patterns, Bundling, Data Patterns, Debug Tricks, Directives, Error Handling, File Conventions, Font Optimization (+12 more)

### Community 17 - "createClient"
Cohesion: 0.15
Nodes (17): InviteClientDialog(), PendingInvitations(), DashboardEmptyStateProps, steps, AssignProgramDialog(), AssignProgramDialogProps, ClientProgramCardProps, DeleteClientProgramButton() (+9 more)

### Community 19 - "Metadata"
Cohesion: 0.11
Nodes (18): Avoid Duplicate Fetches, Basic OG Image, Custom Fonts, Dynamic Metadata, Dynamic OG Image, File Naming, Important Rules, Important: Server Components Only (+10 more)

### Community 21 - "index.ts"
Cohesion: 0.10
Nodes (19): AdherenceSummaryCardProps, AdherenceSummaryCompactProps, ComplianceChartProps, CycleProgressChartProps, LoadChartsProps, AdherenceSummary, ComplianceWeek, CooldownData (+11 more)

### Community 22 - "Topbar.tsx"
Cohesion: 0.10
Nodes (25): ClientProfileHeaderProps, experienceLabels, statusConfig, ClientStatus, ClientStatusMenu(), Topbar(), Avatar(), AvatarBadge() (+17 more)

### Community 23 - "Parallel & Intercepting Routes"
Cohesion: 0.11
Nodes (17): 1. Missing `default.tsx` → 404 on Refresh, 2. Modal Persists After Navigation, 3. Nested Parallel Routes Need Defaults Too, 4. Intercepted Route Shows Wrong Content, 5. TypeScript Errors with `params`, Common Gotchas, Complete Example: Photo Gallery Modal, File Structure (+9 more)

### Community 24 - "dependencies"
Cohesion: 0.12
Nodes (17): @base-ui/react, class-variance-authority, date-fns, @dnd-kit/utilities, dependencies, @base-ui/react, class-variance-authority, date-fns (+9 more)

### Community 25 - "devDependencies"
Cohesion: 0.11
Nodes (19): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, tsx (+11 more)

### Community 26 - "build-workbook.ts"
Cohesion: 0.05
Nodes (67): RFC-4180, addGuideSheet(), addHistorySetsSheet(), addPlanSheet(), addSessionsSheet(), applyCellBorders(), applyColumnFormats(), applyRowFill() (+59 more)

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

### Community 34 - "Available Tools"
Cohesion: 0.15
Nodes (12): Available Tools, Debug Tricks, Example: Get Errors, `get_errors`, `get_logs`, `get_page_metadata`, `get_project_metadata`, `get_routes` (+4 more)

### Community 36 - "Error Handling"
Cohesion: 0.17
Nodes (11): Auth Errors, Error Boundaries, Error Handling, Error Hierarchy, `error.tsx`, `global-error.tsx`, Not Found, `not-found.tsx` (+3 more)

### Community 37 - "File Conventions"
Cohesion: 0.17
Nodes (11): File Conventions, File Conventions Reference, Intercepting Routes, Middleware / Proxy, Next.js 14-15: `middleware.ts`, Next.js 16+: `proxy.ts`, Parallel Routes, Private Folders (+3 more)

### Community 39 - "Font Optimization"
Cohesion: 0.18
Nodes (11): Common Mistakes, Display Strategy, Don't Use Manual Font Links, Font in Specific Components, Font Optimization, Font Weights and Styles, Google Fonts, Local Fonts (+3 more)

### Community 40 - "assertSupabaseEnv"
Cohesion: 0.36
Nodes (7): GET(), GET(), assertSupabaseEnv(), getSupabaseAnonKey(), getSupabaseUrl(), config, proxy()

### Community 41 - "analytics/page.tsx"
Cohesion: 0.13
Nodes (16): ClientAnalyticsPage(), E1RMChart(), AdherenceSummaryCard(), ComplianceChart(), CycleProgressChart(), ExerciseProgressTable(), ExerciseProgressTableProps, trendLabel (+8 more)

### Community 42 - "CoachActivityFeed.tsx"
Cohesion: 0.26
Nodes (8): CoachActivityFeed(), CoachActivityFeedProps, getInitials(), RecentPrsCardProps, SessionNoteIcons(), SessionNoteIconsProps, CoachActivitySession, PersonalRecord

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

### Community 53 - "ClientAttentionBanner.tsx"
Cohesion: 0.20
Nodes (13): ClientAttentionBanner(), ClientAttentionBannerProps, getDetailText(), AttentionBanner(), AttentionBannerProps, getAttentionHref(), AttentionClientsListProps, StatusChipProps (+5 more)

### Community 54 - "package.json"
Cohesion: 0.22
Nodes (8): name, private, scripts, build, dev, lint, start, version

### Community 56 - "PlanningHistoryPanel.tsx"
Cohesion: 0.05
Nodes (75): RecentActivityFeedProps, ExercisePicker(), ExercisePickerProps, ExerciseSessionTimeline(), ExerciseSessionTimelineProps, SessionCycleBadge(), SessionCycleBadgeProps, buildFilterOptions() (+67 more)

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

### Community 105 - "Sportvault Coach — Design System"
Cohesion: 0.15
Nodes (12): Kaaviot, Kultainen sääntö, Numerohierarkia taulukoissa, Pinta- ja viivaskaala, RPE, Saavutettavuus, Semanttinen datapaletti, Sportvault Coach — Design System (+4 more)

### Community 107 - "button.tsx"
Cohesion: 0.13
Nodes (22): AuthForm(), AuthFormProps, formatAuthError(), getUrlAuthError(), ClientNotesDialog(), ClientNotesDialogProps, Button(), buttonVariants (+14 more)

### Community 109 - "supabase.ts"
Cohesion: 0.18
Nodes (10): CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, Json, Tables (+2 more)

### Community 110 - "SetBlockRow.tsx"
Cohesion: 0.32
Nodes (4): CoachNoteEditor(), CoachNoteEditorProps, Textarea(), SetBlockRow()

### Community 119 - "ActiveProgramCard.tsx"
Cohesion: 0.18
Nodes (13): RecentActivityFeed(), ActiveProgramCard(), ActiveProgramCardProps, ClientProgramCard(), CycleWeekIndicator(), CycleWeekIndicatorProps, WorkoutHistoryHero(), WorkoutHistoryHeroProps (+5 more)

### Community 124 - "utils.ts"
Cohesion: 0.28
Nodes (4): OnboardingForm(), ResetPasswordForm(), Input(), Label()

### Community 128 - "StepperNumberInput.tsx"
Cohesion: 0.50
Nodes (7): formatValue(), getDecimalPlaces(), parseNumericValue(), roundToStep(), sanitizeNumericInput(), StepperNumberInput(), StepperNumberInputProps

## Knowledge Gaps
- **508 isolated node(s):** `user_profiles`, `coach_profiles`, `coach_clients`, `coach_session_notes`, `coach_exercise_notes` (+503 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **51 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `StepperNumberInput.tsx`, `WorkoutBuilder.tsx`, `AttentionClientsList.tsx`, `card.tsx`, `SessionDetail.tsx`, `ClientSummaryTable.tsx`, `navigation.ts`, `WorkoutPlanner.tsx`, `[id]/page.tsx`, `createClient`, `index.ts`, `Topbar.tsx`, `NotificationBell.tsx`, `analytics/page.tsx`, `CoachActivityFeed.tsx`, `skeleton.tsx`, `DashboardWeeklyChart.tsx`, `ClientAttentionBanner.tsx`, `PlanningHistoryPanel.tsx`, `button.tsx`, `SetBlockRow.tsx`, `ActiveProgramCard.tsx`, `utils.ts`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `clsx`, `@dnd-kit/core`, `exceljs`, `lucide-react`, `@supabase/ssr`, `@dnd-kit/sortable`, `framer-motion`, `ClientSummaryTable.tsx`, `shadcn`, `package.json`, `next`, `recharts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Why does `react` connect `ClientSummaryTable.tsx` to `dependencies`, `button.tsx`, `utils.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `user_profiles`, `coach_profiles`, `coach_clients` to the rest of the system?**
  _508 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dashboard/queries.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0526111434672879 - nodes in this community are weakly interconnected._
- **Should `WorkoutBuilder.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.13793103448275862 - nodes in this community are weakly interconnected._