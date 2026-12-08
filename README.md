This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Security reports and branch flow

The repository default and new-PR target is `develop`. Changes enter it first,
then promote to `master` for Vercel production. Both version-update and security-fix
Dependabot PRs target develop. Daily scans run on default develop.
All actionable security severities block develop and master. Secrets, broken
scanners, incomplete coverage, unsafe workflows and build failures also block.
No findings have been baselined. Full npm auditing includes development dependencies.

- [Code and workflow findings](https://github.com/ishantrivedi4046/my-portfolio/security/code-scanning)
- [Dependabot alerts](https://github.com/ishantrivedi4046/my-portfolio/security/dependabot)
- [Scan runs and summaries](https://github.com/ishantrivedi4046/my-portfolio/actions)
- [Configuration explained](docs/security-configuration-guide.md)
- [Operations and recovery](docs/security-scanning.md)

Code-scanning results default to develop. Dependency fixes follow the same
develop → master flow; PR target changes automatically rerun the relevant checks.

## Validation

Use Node 22.13+ (22.x) or Node 24. Install with `npm ci`, then run:

```sh
npm run audit:security
npm run lint
npm run typecheck
npm run typecheck:security
npm run test:security
npm run build
npx playwright install chromium
npm run test:browser
```

Browser tests exercise the production server at localhost. Set `PLAYWRIGHT_BASE_URL`
to validate an accessible preview instead. Next.js 16 runs lint separately from builds.
