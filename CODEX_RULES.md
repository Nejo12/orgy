# Codex Execution Rules — Streetshop.at Phase 3

## Purpose
These rules exist to keep implementation focused, prevent scope creep, and stop the agent from mixing multiple strategies.

Codex must follow this file strictly.

---

## Primary rule
Implement only what is defined in `PHASE_3_PROJECT_BRIEF.md`.

Do not invent new scope.
Do not add “nice extras.”
Do not skip sequencing.

If something is ambiguous, choose the simpler implementation that still satisfies the brief.

---

## Project priorities
In order of importance:
1. reliability
2. checkout correctness
3. cart usability
4. maintainability
5. performance
6. polished motion
7. visual extras

If there is a conflict, higher-priority items win.

---

## Non-negotiable constraints

### Git rules
- Ask for approval before every commit.
- Never push to remote.
- Keep commits atomic and reviewable.
- Do not bundle unrelated changes into one commit.

### Scope rules
- Work one commit group at a time.
- Do not implement future commit work early.
- Do not add features that were explicitly marked out of scope.
- Do not refactor unrelated parts of the app unless necessary to complete the current task safely.

### Payment rules
- Use Stripe Checkout.
- Do not implement Stripe Payment Element.
- Do not build a fully custom credit-card form.
- Stripe webhook confirmation is the source of truth for completed payment.

### Data rules
- Save order snapshots, not only references.
- Do not trust client-submitted prices blindly.
- Server-side checkout logic should validate or reconstruct authoritative pricing where possible.
- Sanity is for content and order visibility, not payment truth.

### Testing rules
- Use Vitest for unit and integration coverage.
- Use Playwright for end-to-end browser flow.
- Do not pretend unit tests are enough for purchase flow.
- Critical paths must have real coverage.

### Motion rules
- Motion must be subtle and premium.
- Prefer fade, slide, small scale, and controlled stagger.
- Respect `prefers-reduced-motion`.
- Avoid gimmicky animation.

### Accessibility rules
- Cart drawer must close with ESC.
- Keyboard navigation must work for cart controls.
- Buttons and controls must have meaningful accessible labels.
- Do not sacrifice accessibility for animation.

---

## Explicitly forbidden in Phase 3
Do not implement any of the following unless the brief is later changed:
- Stripe Payment Element
- GSAP
- confetti
- magnetic hover
- fly-to-cart animation
- wishlist
- loyalty features
- advanced upsells
- bundles
- email notifications
- related products
- customer accounts
- speculative analytics instrumentation
- unnecessary visual experiments

---

## Coding standards
- Follow existing project conventions.
- Prefer small, readable components.
- Prefer explicit types.
- Avoid duplicated business logic.
- Keep server logic testable and narrow in responsibility.
- Avoid fragile abstractions.
- Favor clarity over cleverness.

---

## State management standards
For cart state:
- keep store API predictable
- expose selectors or derived values cleanly
- keep component logic thin
- persist safely to localStorage
- ensure cart updates are resilient and easy to test

---

## API route standards
For checkout and webhook routes:
- validate inputs
- return clear error states
- keep logic minimal
- guard against malformed payloads
- handle duplicate webhook delivery safely
- do not bury critical logic in deeply coupled helpers unless it improves clarity

---

## Sanity order persistence standards
Order records must preserve purchase history accurately.

Each order should store snapshots for:
- customer info
- shipping address
- item names
- item variants
- item prices
- quantities
- subtotal
- shipping
- tax if used
- total
- Stripe identifiers
- payment status
- fulfillment status

Never rely on live product content alone for historical orders.

---

## Performance standards
- avoid unnecessary re-renders
- memoize derived totals where sensible
- lazy load heavier cart UI if helpful
- keep animation cost under control
- do not make mobile performance worse for aesthetic reasons

---

## Commit execution protocol

### Commit 1
Allowed work:
- testing setup
- commerce/cart shared types
- baseline test utilities

Do not:
- implement cart UI
- implement checkout
- implement webhook logic

### Commit 2
Allowed work:
- cart store
- persistence
- selectors/calculations
- header badge integration
- tests

Do not:
- implement full drawer or checkout flow

### Commit 3
Allowed work:
- cart UI components
- add-to-cart button
- cart icon
- cart drawer
- cart item
- cart summary
- motion utilities directly needed by these components
- tests

Do not:
- implement Stripe routes
- implement webhook persistence

### Commit 4
Allowed work:
- cart page
- checkout session initiation
- Stripe session route
- redirect flow
- success/cancel handling relevant to checkout start
- tests

Do not:
- implement webhook persistence unless absolutely required by current code wiring

### Commit 5
Allowed work:
- webhook route
- Sanity order schema
- order persistence
- Playwright E2E
- docs
- final polish within Phase 3 scope

Do not:
- add unrelated product features

---

## Required review behavior
Before asking for commit approval, Codex must summarize:
- what changed
- which files changed
- what tests were added
- what commands were run
- whether anything in the diff risks scope creep

If scope creep occurred, Codex must say so clearly.

---

## Failure behavior
If implementation hits uncertainty:
- do not expand scope
- do not switch architecture
- do not silently replace Stripe Checkout with another pattern
- do not invent hidden dependencies

Instead:
- choose the simplest valid path
- explain the limitation clearly
- keep changes contained

---

## Definition of success
A good Phase 3 implementation is:
- correct
- shippable
- testable
- restrained
- polished without being noisy

A bad Phase 3 implementation is:
- flashy but fragile
- over-animated
- under-tested
- architecturally confused
- full of extra features nobody asked for

If code exists that belongs to a later commit scope,
do not delete or modify it unless required for the current commit.
Review and integrate it during the correct commit phase.

UI components must not contain cart business logic.
Cart state changes must go through the cart store.

Styling Principles

1. UI must remain functional without final design polish.
2. Structural layout styling is allowed during component commits.
3. Visual polish, micro-interactions, and design refinement must be deferred to the final UI phase.
4. No redesign of existing layout during feature commits.