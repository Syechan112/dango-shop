# Project Instructions (`QR-Based Digital Catalog & Ordering System`)

## Project Overview
- **Purpose:** Web-based digital catalog and ordering system with QR-code guest ordering, physical QRIS payment verification, digital receipts, and a minimalist seller commerce dashboard.
- **Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Zustand, TanStack Query, React Hook Form, Zod, Lucide React, Supabase (PostgreSQL, Auth, Storage, Realtime).
- **Package Manager:** npm (`package.json`, `package-lock.json`).

## Repository Structure
- `src/` — Core React application frontend (customer catalog, cart, checkout, tracking, receipt, and seller dashboard).
- `src/components/` — Reusable tactile UI components, custom modals, 3D product cards, and floating panels.
- `src/pages/` — Customer and seller dashboard views.
- `src/store/` — Zustand store for cart state and local persistence.
- `src/lib/` — Supabase client configuration, mock fallback data, and utility functions.
- `src/types/` — Shared TypeScript domain models and database schemas.
- `supabase/migrations/` — PostgreSQL migrations, RLS policies, and initial seeds.
- `.git-workflow/` — Git workflow states, checkpoints, and journals.

## Verified Commands
```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Typecheck and lint
npm run lint
```

## Project-Specific Conventions & Constraints
- Strictly adhere to `dango-prd.md` for business logic, atomic order transitions, and physical QRIS manual verification workflows.
- Strictly adhere to `design-dango.md` and `ui-ux-design-pro` specifications: minimalist, tactile soft UI, 3D perspective cards, and custom floating modals (no native `<select>` or `<dialog>`).
- Maintain clean atomic Git commits according to `git-workflow-automation` convention (`[CATEGORY] [SCOPE] description`).
- Never expose sensitive service keys or `.env` secrets.

## Automatic Skill Routing

Before acting on any non-trivial request, classify the user's intent, scope, and risk profile, then automatically load the smallest sufficient combination of installed OpenCode skills using the native skill-loading mechanism—without requiring the user to name skills manually.

### Installed Skill Routing Table
| Task Intention | Installed Skill to Load | When to Trigger |
| :--- | :--- | :--- |
| Project Understanding | `project-intelligence` | Exploring codebase layout, dependency graphs, or data flows |
| Multi-Step Planning | `precision-task-planner` | Planning multi-file features or complex refactorings |
| Code Implementation | `surgical-code-editor` | Modifying existing components, state logic, or fixing defects |
| Frontend & Visual Design | `design-fidelity-engineer` | Designing or refining UI components, layouts, and responsive states |
| Advanced UI/UX & Motion | `ui-ux-design-pro` | Crafting 3D card tilt, tactile soft UI, and fluid Framer Motion states |
| API & Interface Contracts | `contract-integrity` | Modifying database schemas, Supabase queries, or shared types |
| Change Impact Analysis | `change-impact-analyzer` | Assessing blast radius on shared components or order state machine |
| Bug Investigation | `root-cause-investigator` | Diagnosing state machine bugs, calculation errors, or broken flows |
| Regression Verification | `regression-guardian` | Verifying checkout calculations, cart mutations, and auth guardrails |
| Git Workflow Automation | `git-workflow-automation` | Managing commits, branches, checkpoints, and integration safely |
| Final Delivery Review | `delivery-gatekeeper` | Pre-completion quality checklist, build verification, and readiness audit |

### Composite Workflow Recipes
- **Feature Implementation:** `precision-task-planner -> ui-ux-design-pro -> surgical-code-editor -> regression-guardian`
- **Bug Fix:** `root-cause-investigator -> surgical-code-editor -> regression-guardian`
- **UI & Interaction Polish:** `ui-ux-design-pro -> design-fidelity-engineer -> delivery-gatekeeper`

### Routing Priorities & Loading Rules
1. **Intent & Risk Drive Selection:** User intent determines the primary skill; risk to order state or payment verification triggers impact and regression validation.
2. **Proportionality:** Skip multi-skill orchestration for trivial read-only queries or single-line cosmetic adjustments.
3. **Read-Only Discipline:** Read-only requests must never trigger code-modifying skills.
4. **Native Loading Hygiene:** Load skill instructions before executing specialized workflows; never pretend an unloaded skill is active.
5. **Hierarchy:** Explicit user constraints and global safety rules take precedence over optional local routing defaults.
