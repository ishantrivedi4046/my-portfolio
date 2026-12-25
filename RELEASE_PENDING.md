# Release Pending

## Dependabot checks — my-portfolio (PR #34)

Dependabot PRs can pass the required checks once the secret below exists.

```yaml
feature: dependabot-checks
repo: my-portfolio
pr: https://github.com/ishantrivedi4046/my-portfolio/pull/34
secrets:
  - key: SEMGREP_APP_TOKEN
    action: add
    env: github-dependabot
    is_secret: true
    note: A second Semgrep Agent (CI) token, saved as a repository Dependabot secret. The Actions secret of the same name stays as it is. Never put its value in this manifest.
```
