# Graph Report - my-portfolio  (2026-12-09)

## Corpus Check
- 59 files · ~17,668 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .scss 7, (none) 3, .toml 1)

## Summary
- 435 nodes · 594 edges · 22 communities (16 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4f75c782`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Contact.tsx
- package.json
- promotion
- react
- policy.ts
- compilerOptions
- react
- semgrep
- Release Pending
- @expertise/constant.ts
- next.config.mjs
- application.yml
- env
- updates
- compilerOptions
- Security configuration field guide
- security/package.json
- AGENTS.md
- Initial dependency security debt
- scripts

## God Nodes (most connected - your core abstractions)
1. `with` - 17 edges
2. `compilerOptions` - 16 edges
3. `react` - 15 edges
4. `next` - 14 edges
5. `env` - 12 edges
6. `scripts` - 10 edges
7. `updates` - 9 edges
8. `publish` - 9 edges
9. `compilerOptions` - 9 edges
10. `AnimatedText()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Benefits()` --calls--> `AnimatedText()`  [EXTRACTED]
  src/app/@benefits/page.tsx → src/shared-resources/components/animated/text/AnimatedText.tsx
- `ProjectsPage()` --calls--> `AnimatedText()`  [EXTRACTED]
  src/app/@projects/page.tsx → src/shared-resources/components/animated/text/AnimatedText.tsx
- `SlideProps` --inherits--> `CoverFlowSlideType`  [EXTRACTED]
  src/app/@projects/swiper/cover-flow-slider/ProjectSlide.tsx → src/app/@projects/swiper/cover-flow-slider/types.ts
- `CoverFlowSliderProps` --references--> `CoverFlowSlideType`  [EXTRACTED]
  src/app/@projects/swiper/cover-flow-slider/ProjectSlider.tsx → src/app/@projects/swiper/cover-flow-slider/types.ts
- `RootLayout()` --calls--> `Header()`  [EXTRACTED]
  src/app/layout.tsx → src/app/components/header/Header.tsx

## Import Cycles
- None detected.

## Communities (22 total, 6 thin omitted)

### Community 0 - "Contact.tsx"
Cohesion: 0.09
Nodes (16): next, About(), Contact(), NAVIGATION_ITEMS, Header(), INTER, metadata, RootLayout() (+8 more)

### Community 1 - "package.json"
Cohesion: 0.06
Nodes (44): ESLINT_CONFIG, dependencies, next@16.5.1, react@19.3.1, react-dom@19.3.1, react-modal@3.16.3, sharp@0.35.6, swiper@14.5.0 (+36 more)

### Community 2 - "promotion"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, HEAD_BRANCH, HEAD_REPOSITORY, jobs, promotion, name (+12 more)

### Community 3 - "react"
Cohesion: 0.14
Nodes (12): classnames@^2.5.1, classnames, CardsSliderProps, ProjectDetailsModal(), ProjectDetailsModalProps, Slide(), SlideProps, CoverFlowSlider() (+4 more)

### Community 4 - "policy.ts"
Cohesion: 0.09
Nodes (25): EXCEPTION, FINDING, NOW, asObject(), asString(), ExceptionRecord, parseDate(), parseExceptionRecords() (+17 more)

### Community 5 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 6 - "react"
Cohesion: 0.09
Nodes (15): react, Benefits(), ExpertiseScroller(), Expertise(), PROJECTS, ProjectsPage(), CardsSlider(), DEVSLANE_SKILLS (+7 more)

### Community 7 - "semgrep"
Cohesion: 0.04
Nodes (47): concurrency, cancel-in-progress, group, env, FINDING_POLICY, argument, product, jobs (+39 more)

### Community 8 - "Release Pending"
Cohesion: 0.50
Nodes (3): Clean security base — my-portfolio (PR pending), GitHub security scanning — my-portfolio (PR #5), Release Pending

### Community 13 - "application.yml"
Cohesion: 0.07
Nodes (26): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+18 more)

### Community 14 - "env"
Cohesion: 0.09
Nodes (33): BASE_SHA, HEAD_SHA, PRODUCT, SCAN_ARGUMENT, SEMGREP_APP_TOKEN, SEMGREP_BRANCH, SEMGREP_IMAGE, TOOL_SHA256 (+25 more)

### Community 15 - "updates"
Cohesion: 0.11
Nodes (18): default-days, dependency-type, update-types, development-minor-patch, day, interval, time, timezone (+10 more)

### Community 16 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowImportingTsExtensions, module, moduleResolution, noEmit, skipLibCheck, strict, target (+2 more)

### Community 17 - "Security configuration field guide"
Cohesion: 0.09
Nodes (20): Branch flow and rollout, Dependabot and maintenance, Policy files and helper scripts, Scanner command flags, Security configuration field guide, Where to review findings on GitHub, Workflow controls, Account setup and rollout (+12 more)

### Community 20 - "Initial dependency security debt"
Cohesion: 0.50
Nodes (3): December remediation candidate, Decision and remediation, Initial dependency security debt

### Community 21 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, audit:security, build, dev, lint, start, test:browser, test:security (+2 more)

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Contact.tsx` to `package.json`, `react`, `react`, `@expertise/constant.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `Contact.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09446693657219973 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Contact.tsx`, `package.json`, `react`, `@expertise/constant.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.055272108843537414 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `promotion` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.14130434782608695 - nodes in this community are weakly interconnected._