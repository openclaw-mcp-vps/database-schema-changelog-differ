# Build Task: database-schema-changelog-differ

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: database-schema-changelog-differ
HEADLINE: Auto-generate database migration changelogs
WHAT: Connect to staging/prod DBs, detect schema changes, generate human-readable changelog entries
WHY: Teams forget to document DB changes, breaking deployments and confusing stakeholders
WHO PAYS: Engineering teams, DevOps engineers, technical product managers
NICHE: developer-tools
PRICE: $$19/mo

ARCHITECTURE SPEC:
A Next.js web app that connects to multiple databases via secure connection strings, compares schema snapshots using SQL introspection queries, and generates markdown changelogs with diff visualization. Uses background jobs to periodically check for changes and sends notifications when schema drift is detected.

PLANNED FILES:
- app/page.tsx
- app/dashboard/page.tsx
- app/api/databases/route.ts
- app/api/schema-diff/route.ts
- app/api/webhooks/lemonsqueezy/route.ts
- components/database-connection-form.tsx
- components/schema-diff-viewer.tsx
- components/changelog-generator.tsx
- lib/database-connectors.ts
- lib/schema-parser.ts
- lib/diff-engine.ts
- lib/changelog-formatter.ts
- lib/lemonsqueezy.ts
- lib/auth.ts
- prisma/schema.prisma
- middleware.ts

DEPENDENCIES: next, tailwindcss, prisma, pg, mysql2, better-sqlite3, next-auth, @lemonsqueezy/lemonsqueezy.js, zod, react-hook-form, lucide-react, date-fns, react-diff-viewer, node-cron, resend

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/database-schema-changelog-differ
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019e14fc-8a3c-7f81-9d53-787abcd5d29b
--------
user
# Build Task: database-schema-changelog-differ

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: database-schema-changelog
Please fix the above errors and regenerate.