# Graph Report - my-portfolio  (2026-12-25)

## Corpus Check
- 63 files · ~19,292 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .scss 7, (none) 3, .toml 1)

## Summary
- 460 nodes · 618 edges · 31 communities (24 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f487ec22`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Contact.tsx
- package.json
- promotion
- AnimatedText
- policy.ts
- compilerOptions
- react
- semgrep
- RELEASE_PENDING.md
- Portfolio design
- next.config.mjs
- application.yml
- env
- updates
- compilerOptions
- Security configuration field guide
- security/package.json
- Repository graph
- Initial dependency security debt
- scripts
- policy.ts
- dependencies
- @playwright/test
- True
- 2026-12-25 — PR #33 (develop → master)
- eslint.config.mjs
- tailwindcss
- projects.spec.ts

## God Nodes (most connected - your core abstractions)
1. `with` - 17 edges
2. `compilerOptions` - 16 edges
3. `react` - 15 edges
4. `next` - 14 edges
5. `env` - 12 edges
6. `updates` - 10 edges
7. `scripts` - 10 edges
8. `publish` - 9 edges
9. `compilerOptions` - 9 edges
10. `AnimatedText()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `ProjectsPage()` --calls--> `AnimatedText()`  [EXTRACTED]
  src/app/@projects/page.tsx → src/shared-resources/components/animated/text/AnimatedText.tsx
- `Benefits()` --calls--> `AnimatedText()`  [EXTRACTED]
  src/app/@benefits/page.tsx → src/shared-resources/components/animated/text/AnimatedText.tsx
- `SlideProps` --inherits--> `CoverFlowSlideType`  [EXTRACTED]
  src/app/@projects/swiper/cover-flow-slider/ProjectSlide.tsx → src/app/@projects/swiper/cover-flow-slider/types.ts
- `CoverFlowSliderProps` --references--> `CoverFlowSlideType`  [EXTRACTED]
  src/app/@projects/swiper/cover-flow-slider/ProjectSlider.tsx → src/app/@projects/swiper/cover-flow-slider/types.ts
- `RootLayout()` --calls--> `Header()`  [EXTRACTED]
  src/app/layout.tsx → src/app/components/header/Header.tsx

## Import Cycles
- None detected.

## Communities (31 total, 7 thin omitted)

### Community 0 - "Contact.tsx"
Cohesion: 0.09
Nodes (15): About(), Contact(), NAVIGATION_ITEMS, Header(), INTER, metadata, RootLayout(), NotFoundPage() (+7 more)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, autoprefixer@^10.0.1, postcss@^8, sass@^1.70.0, @types/node@^22, @types/react@^19.3.4, @types/react-dom@^19, @types/react-modal@^3.16.3 (+14 more)

### Community 2 - "promotion"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, HEAD_BRANCH, HEAD_REPOSITORY, jobs, promotion, name (+12 more)

### Community 3 - "AnimatedText"
Cohesion: 0.15
Nodes (11): Benefits(), ExpertiseScroller(), Expertise(), DEVSLANE_SKILLS, GEEKS_FOR_GEEKS_SKILLS, WorkPage(), AnimatedCard(), AnimatedCardProps (+3 more)

### Community 4 - "policy.ts"
Cohesion: 0.15
Nodes (10): CLI_PATH, SERIOUS_FINDING, asObject(), ObjectValue, parseSemgrep(), Product, SecurityFinding, severityOf() (+2 more)

### Community 5 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 6 - "react"
Cohesion: 0.10
Nodes (18): classnames@^2.5.1, classnames, next, react, swiper, PROJECTS, ProjectsPage(), CardsSlider() (+10 more)

### Community 7 - "semgrep"
Cohesion: 0.06
Nodes (38): concurrency, cancel-in-progress, group, env, FINDING_POLICY, argument, product, jobs (+30 more)

### Community 10 - "next.config.mjs"
Cohesion: 0.40
Nodes (3): CONTENT_SECURITY_POLICY, nextConfig, SECURITY_HEADERS

### Community 13 - "application.yml"
Cohesion: 0.07
Nodes (26): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+18 more)

### Community 14 - "env"
Cohesion: 0.09
Nodes (33): BASE_SHA, HEAD_SHA, PRODUCT, SCAN_ARGUMENT, SEMGREP_APP_TOKEN, SEMGREP_BRANCH, SEMGREP_IMAGE, TOOL_SHA256 (+25 more)

### Community 15 - "updates"
Cohesion: 0.09
Nodes (21): default-days, dependency-type, update-types, development-minor-patch, dependency-name, update-types, day, interval (+13 more)

### Community 16 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowImportingTsExtensions, module, moduleResolution, noEmit, skipLibCheck, strict, target (+2 more)

### Community 17 - "Security configuration field guide"
Cohesion: 0.08
Nodes (22): Branch flow and rollout, Dependabot and maintenance, Policy files and helper scripts, Scanner command flags, Security configuration field guide, Site security headers, Where to review findings on GitHub, Workflow controls (+14 more)

### Community 19 - "Repository graph"
Cohesion: 0.50
Nodes (3): Next.js upgrade reminders, Repository graph, This is NOT the Next.js you know

### Community 20 - "Initial dependency security debt"
Cohesion: 0.40
Nodes (4): December remediation candidate, Decision and remediation, Initial dependency security debt, Rejected major update proposals

### Community 21 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, audit:security, build, dev, lint, start, test:browser, test:security (+2 more)

### Community 22 - "policy.ts"
Cohesion: 0.22
Nodes (15): EXCEPTION, FINDING, NOW, asObject(), asString(), ExceptionRecord, parseDate(), parseExceptionRecords() (+7 more)

### Community 23 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, next@16.5.3, react@19.3.1, react-dom@19.3.1, react-modal@3.16.3, sharp@0.35.6, swiper@14.5.0, react-dom (+2 more)

### Community 24 - "@playwright/test"
Cohesion: 0.20
Nodes (6): @playwright/test@1.66.1, PLAYWRIGHT_CONFIG, @playwright/test, EXPECTED_HEADERS, EXPECTED_RULES, Window

### Community 25 - "True"
Cohesion: 0.22
Nodes (9): branches, types, branches, cron, True, pull_request, push, schedule (+1 more)

### Community 26 - "2026-12-25 — PR #33 (develop → master)"
Cohesion: 0.29
Nodes (6): 2026-12-25 — PR #33 (develop → master), 2026-12-25 — PR #39 (develop → master), Clean security base — my-portfolio (PR #23), Dependabot checks — my-portfolio (PR #34), GitHub security scanning — my-portfolio (PR #5), Release Done

### Community 27 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): ESLINT_CONFIG, eslint@9.39.5, eslint-config-next@16.5.3, eslint, eslint-config-next

### Community 28 - "tailwindcss"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.3.0, tailwindcss, config

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `react` to `Contact.tsx`, `package.json`, `AnimatedText`, `Portfolio design`, `dependencies`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `Contact.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09246088193456614 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Contact.tsx`, `package.json`, `AnimatedText`, `Portfolio design`, `dependencies`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11857707509881422 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `@playwright/test` to `package.json`, `projects.spec.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `promotion` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `AnimatedText` be split into smaller, more focused modules?**
  _Cohesion score 0.1471861471861472 - nodes in this community are weakly interconnected._