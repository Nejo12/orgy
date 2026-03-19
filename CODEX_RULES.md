# Codex Execution Rules — Demo-First Phase 3

## Purpose
Keep implementation aligned with the current goal: a presentation-quality demo for an artist platform.

If older docs or code assume production-commerce behavior, follow this file and `PHASE_3_PROJECT_BRIEF.md`.

---

## Primary rule
Implement only what improves the current demo.

- Do not expand into production hardening unless it is required for the demo to work.
- Do not add unrelated features or backend systems.
- If something is ambiguous, choose the lightest believable solution.

---

## Project priorities
In order of importance:
1. visual impact
2. artist-platform storytelling
3. believable demo interactions
4. content flexibility
5. accessibility and performance
6. maintainability
7. production readiness later

If there is a conflict, higher-priority items win.

---

## Non-negotiable constraints

### Git rules
- Ask for approval before every commit.
- Never push to remote.
- Keep commits atomic and reviewable.
- Do not bundle unrelated changes into one commit.

### Scope rules
- Work only on the current task and current brief.
- Do not refactor unrelated parts of the app unless required to complete the task safely.
- Do not build production infrastructure just because it would be correct later.

### Demo rules
- Treat this project as a presentation demo, not a production-ready commerce build.
- Real Stripe payment is not required.
- Webhooks, order persistence, and notifications are optional unless they directly support the demo.
- If a real integration adds cost or complexity without improving the presentation, use a placeholder instead.

### Placeholder rules
Previously forbidden features are allowed only as lightweight demo placeholders when they improve the pitch.

Explicitly allowed as demo-only placeholders:
- Stripe Payment Element or other payment UI mock
- GSAP used minimally for presentation polish
- email notification previews or fake confirmation flows

Placeholder features must:
- be clearly demo-only
- stay lightweight
- avoid major architecture expansion
- avoid implying backend completeness that does not exist

### Motion rules
- Motion must stay controlled, tasteful, and performance-safe.
- Prefer fade, slide, slight scale, and restrained stagger.
- Respect `prefers-reduced-motion`.
- Decorative motion is allowed only if it supports the demo and remains lightweight.

### Accessibility rules
- Do not sacrifice accessibility for presentation polish.
- Keep keyboard access, labels, and reduced-motion support intact for interactive UI.

### Testing rules
- Test the demo-critical behavior that is actually implemented.
- Do not build production-grade test matrices for placeholder flows.
- Add coverage where it protects believable demo behavior or prevents regressions.

---

## Delivery standards
- Follow existing project conventions.
- Prefer small, readable changes.
- Be explicit when something is mocked, simulated, or placeholder-only.
- Keep implementation clear enough that production hardening can happen later without confusion.

---

## Required review behavior
Before asking for commit approval, summarize:
- what changed
- which files changed
- what tests were added or updated
- what commands were run
- whether anything in the diff risks scope creep

If scope creep occurred, say so clearly.

---

## Failure behavior
If implementation hits uncertainty:
- do not expand scope
- do not force a production architecture
- do not add hidden dependencies

Instead:
- choose the simplest valid demo-first path
- document the limitation clearly
- keep changes contained

---

## Definition of success
Phase 3 is successful when the demo feels convincing quickly:
- presentation quality is strong
- artist-focused storytelling is clear
- interactions feel believable
- placeholders are honest and lightweight
- accessibility and performance remain acceptable
