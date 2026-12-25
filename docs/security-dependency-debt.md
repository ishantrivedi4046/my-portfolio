# Initial dependency security debt

Historical inventory: the following November findings describe the pre-remediation lockfile. The December remediation enforces all actionable severities on both branches; see the current inventory below. No exceptions applied.

Initial full Supply Chain scan on 2026-11-12 resolved 389 dependencies and reported 142 findings.
The independent repository policy identifies 73 promotion-blocking findings: 67 high and 6 critical.
These findings predate this infrastructure change; the npm manifest and lockfile are unchanged.

Evidence: [full scan and exact fingerprint logs](https://github.com/ishantrivedi4046/my-portfolio/actions/runs/43190255615).
Semgrep findings: [workspace repository view](https://semgrep.dev/orgs/astrocoder-technologies-4046/findings?repo=ishantrivedi4046/my-portfolio&ref=codex/security-infrastructure).

| Existing package | High findings | Critical findings |
| --- | ---: | ---: |
| brace-expansion@1.1.11 | 5 | 0 |
| brace-expansion@2.0.1 | 5 | 0 |
| braces@3.0.2 | 1 | 0 |
| browserslist@4.22.3 | 2 | 0 |
| cross-spawn@7.0.3 | 1 | 0 |
| flatted@3.2.9 | 3 | 0 |
| glob@10.3.10 | 1 | 0 |
| immutable@4.3.5 | 4 | 0 |
| js-yaml@4.1.0 | 9 | 0 |
| lodash@4.17.21 | 2 | 0 |
| minimatch@3.1.2 | 3 | 0 |
| minimatch@9.0.3 | 3 | 0 |
| nanoid@3.3.7 | 6 | 0 |
| next@14.1.0 | 13 | 5 |
| picomatch@2.3.1 | 1 | 0 |
| postcss@8.4.31 | 2 | 0 |
| postcss@8.4.33 | 2 | 0 |
| sharp@0.33.5 | 3 | 0 |
| source-map-js@1.0.2 | 1 | 0 |
| swiper@11.1.0 | 0 | 1 |

Counts are findings, not unique advisories; an advisory may produce more than one finding.
The six critical findings concern Next.js (five findings) and Swiper (one finding).
Scanner reachability output does not establish exploitability or absence of risk; it is not used to exempt findings.

## Decision and remediation

Security owner: `ishantrivedi4046`. The owner selected report-only source/dependency
findings on develop and strict enforcement on master. Install reporting first,
review the GitHub findings, then fix them through develop before production
promotion. This inventory records existing debt, not accepted risk. No source/dependency baseline loader exists; the workflow exception store remains
empty; no expiry/baseline waiver is used to make the setup mergeable.
This was the initial rollout decision. It is superseded by strict enforcement of all actionable severities on develop and master.

Resolve direct dependency advisories through reviewed compatible updates; evaluate
transitive fixes with their parent dependency. Keep framework upgrades separate
and verify install, lint, type checking, build and the Vercel preview before merging.
Real leaked secrets never qualify for this dependency-debt process.

## December remediation candidate

The refreshed npm baseline contained 30 vulnerable package entries: 3 critical,
18 high and 9 moderate. GitHub develop had 152 open Code scanning instances,
including four workflow recommendations; GitHub had no open secret alerts.

- Next.js 16.5.1, React/React DOM 19.3.1, Swiper 14.5.0, Sharp 0.35.6.
- Removed Lodash: both consumers needed stable list keys rather than an ID library.
- Normal compatible parent/transitive resolution: no overrides, forced installs or legacy peer flags.
- Full npm audit now returns zero vulnerabilities including development dependencies.
- ESLint 9.39.5 remains required by the upstream Next.js React/import/accessibility plugins:
  their current peer ranges reject ESLint 10. Version 9 is deprecated upstream;
  no known npm advisory remains. Upgrade when those plugins support ESLint 10.
- All four workflow recommendations fixed: dedicated scanning environment,
  documented publisher permissions and promotion-workflow concurrency.
- Authenticated PR #23 verification on head `5568589`: [Security run](https://github.com/ishantrivedi4046/my-portfolio/actions/runs/48151721822)
  accepted zero-result Code, Supply Chain and zizmor SARIF analyses; Code scanned
  94 targets with TypeScript cross-file analysis. Root npm lockfile resolution passed.
- [Application validation](https://github.com/ishantrivedi4046/my-portfolio/actions/runs/48151721673)
  passed audit, lint, both type checks, build and applicable desktop/mobile browser tests.
- The signed-in Vercel dashboard verified Preview Ready for the same head and
  Node 24 selected by package engines over the project default Node 26. CI validates Node 22.
  Promoted to production through PR #33 on 2026-12-25.
- Protected preview rendering, keyboard dialog dismissal and responsive layout were
  checked in Safari. Unauthenticated remote Playwright reaches Vercel login; protection
  was retained. The complete automated interaction suite passed locally and in CI.

Historical/master results are retained, never dismissed to make develop look clean.

## Rejected major update proposals

Dependabot rebased PR #18 to TypeScript 7.0.2 after remediation; its Vercel
preview `dpl_2gUyDJZNgSREezGLSkggn4kG8YvH` failed during installation because
Next.js lint tooling requires TypeScript below 6.1. This was not a develop failure.
PR #15 proposes ESLint 10, which the current React/import/accessibility plugin
peer ranges do not support. Both proposals were rejected without changing the
patched develop versions. CI now explicitly validates the complete peer tree:
a successful install/build with peer warnings is insufficient. Dependabot and
security advisory monitoring remain enabled, and no alerts are ignored.

Since 2026-12-25, `.github/dependabot.yml` skips major version updates of ESLint,
TypeScript, Tailwind CSS, Sass and `@types/node`, because each weekly run proposed them again.
