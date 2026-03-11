# AGENTS.md
Streetshop.at — Codex Implementation Rules

This repository uses Codex for controlled, commit-scoped implementation.
All agents must follow these rules before making any change.

---

# Source of Truth

Before writing or modifying any code, read:

1. PHASE_3_PROJECT_BRIEF.md
2. CODEX_RULES.md
3. AGENTS.md

These files define the allowed scope, architecture decisions, and sequencing.

If instructions conflict:
1. CODEX_RULES.md wins
2. PHASE_3_PROJECT_BRIEF.md second
3. AGENTS.md third

---

# Phase 3 Execution Model

Phase 3 work is executed **one commit group at a time**.

Allowed commit groups:

1. Testing infrastructure + commerce types
2. Cart store + header badge
3. Cart UI components
4. Cart page + Stripe checkout session
5. Webhook + Sanity orders + E2E

No work from later commits may be implemented early.

---

# Mandatory Implementation Workflow

Agents must follow this sequence:

1. Inspect repository state
2. Identify files needed for the current commit scope
3. Implement minimal valid solution
4. Add tests
5. Run validation commands
6. Summarize diff
7. Request commit approval

Agents must **stop after step 7**.

Never continue automatically to the next commit group.

---

# Git Rules

Required:

- Ask for approval before committing
- Keep commits small and atomic
- Group related changes only
- Explain the diff before commit

Forbidden:

- Never push to remote
- Never combine multiple commit scopes
- Never refactor unrelated files

---

# Scope Control

Agents must **not introduce work outside the current commit scope**.

Examples of scope violations:

- implementing checkout during cart-store commit
- adding animation experiments
- creating unrelated components
- redesigning layout or theme
- modifying product schema unnecessarily

If code already exists that belongs to a later scope:

**Leave it untouched.**

Do not delete it unless explicitly instructed.

---

# Payment Architecture Rules

The project uses:

Stripe Checkout (NOT Payment Element)

Agents must:

- create Stripe Checkout sessions server-side
- verify Stripe webhook signatures
- persist orders after webhook confirmation

Agents must NOT:

- build a custom credit card form
- switch payment architecture
- store payment state only in Sanity

Stripe is the payment source of truth.

---

# Data Integrity Rules

Orders must store **snapshots**.

Each order must include:

- product title snapshot
- variant snapshot
- quantity
- price snapshot
- subtotal
- shipping
- tax (if applicable)
- total
- Stripe session id
- payment status
- fulfillment status

Never rely solely on product references.

---

# Animation Rules

Motion must be:

- subtle
- controlled
- performance-safe
- accessible

Allowed:

- fade
- slide
- slight scale
- controlled stagger

Forbidden in Phase 3:

- confetti
- magnetic hover
- fly-to-cart animation
- heavy parallax
- experimental motion libraries

Respect `prefers-reduced-motion`.

---

# Testing Requirements

Use:

Vitest for:
- unit tests
- store logic
- utilities
- components

Playwright for:
- purchase flow
- cart interaction
- checkout redirect

Critical paths must be tested.

Do not rely on unit tests alone for checkout flows.

---

# Accessibility Requirements

Cart interactions must support:

- keyboard navigation
- ESC to close cart drawer
- accessible button labels
- screen reader compatibility
- reduced motion preferences

Accessibility must never be sacrificed for animation.

---

# Performance Rules

Agents must:

- avoid unnecessary re-renders
- memoize totals when appropriate
- lazy-load heavy cart UI when beneficial
- avoid animation-heavy rendering

Mobile performance is a priority.

---

# Reporting Before Commit

Before requesting commit approval, agents must report:

1. Summary of changes
2. Files modified
3. Tests added or updated
4. Commands executed
5. Possible scope creep
6. Technical risks or assumptions

Agents must **wait for approval before committing**.

---

# Failure Handling

If implementation uncertainty occurs:

Do NOT:
- expand scope
- redesign architecture
- introduce unrelated dependencies

Instead:

- choose the simplest valid solution
- document the limitation
- request clarification if necessary

---

# Success Definition

Phase 3 implementation is successful when:

- shopping flow works end-to-end
- Stripe checkout works
- orders persist in Sanity
- cart UX is smooth
- animations are subtle
- critical flows are tested

# Mandatory Review Gate

Before any commit approval request, run a review pass against the current diff.

The review pass must check:
- scope compliance
- architecture compliance
- unused/orphaned code risk
- correctness
- tests
- accessibility
- performance
- security/payment safety

A commit should be blocked if:
- it violates the assigned commit scope
- it introduces architecture drift
- it adds dead or disconnected code without justification
- it weakens payment correctness
- it lacks critical tests