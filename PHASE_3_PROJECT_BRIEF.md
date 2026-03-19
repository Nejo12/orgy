# Phase 3 Project Brief — Demo-First Artist Platform

## Project
Streetshop.at redesign / rebuild for the King Orgasmus brand.

## Phase objective
Deliver a presentation-quality demo that sells the artist platform vision quickly.

This phase should optimize for:
- visual impact
- artist-focused storytelling
- believable merch and fan interaction flows
- lightweight polish that makes the demo memorable

This phase should not optimize for production-commerce completeness.

---

## Core goal
Show a convincing artist platform experience that feels premium, sharp, and demo-ready within the first 30 seconds.

The demo should make it easy to present:
- artist identity
- merch presentation
- fan engagement potential
- believable purchase or confirmation moments

---

## Demo-first rules
- Treat all implementation as demo-first unless the task explicitly says otherwise.
- Real Stripe payment is not required.
- Real webhook handling, order persistence, and email delivery are not required unless they directly improve the demo.
- If a placeholder tells the story faster with less risk, prefer the placeholder.

---

## In scope
- homepage and content polish that strengthens the pitch
- artist-platform storytelling sections
- merch presentation and product-page refinement
- believable cart or checkout UI if it helps the demo
- lightweight motion and interaction polish
- reduced-motion support and basic accessibility
- concise testing for implemented interactive behavior
- documentation that keeps Codex aligned with the demo goal

---

## Out of scope unless explicitly requested
- production-grade payment correctness
- full webhook infrastructure
- hardened order management
- admin/backoffice expansion
- backend work that does not improve the demo
- infrastructure work done only for future production readiness

---

## Allowed demo-only placeholders
The following are explicitly allowed when they improve the presentation and remain lightweight:
- Stripe Payment Element or other payment UI mock
- GSAP for restrained presentation polish
- email notification previews or mock confirmation flows

Rules for placeholders:
- clearly frame them as demo-only
- keep them visually believable
- avoid major architecture expansion
- do not imply real production readiness where it does not exist

---

## UX direction
- dark, refined, artist-led
- strong typography and visual hierarchy
- controlled, polished motion
- premium product presentation
- mobile-friendly and presentation-safe

Motion should support clarity, not become the main event.

Preferred motion:
- fade
- slide
- slight scale
- restrained stagger

Avoid:
- noisy gimmicks
- heavy animation layers
- interaction ideas that cost more than they sell

Respect `prefers-reduced-motion`.

---

## Commerce guidance
Commerce in this phase is for demonstration value.

Allowed:
- believable cart states
- checkout UI placeholders
- mock success states
- demo-safe pricing and confirmation flows

Not required:
- live Stripe payment
- verified webhook completion
- production order persistence

If real commerce code is added, keep it minimal and only when it improves the demo directly.

---

## Testing guidance
- Test the interactive behavior that is actually presented in the demo.
- Prioritize confidence in visible flows over broad infrastructure coverage.
- Do not add heavyweight test work for placeholder features unless the placeholder has meaningful logic.

---

## Definition of done
Phase 3 is successful when:
- the site looks presentation-ready
- the artist-platform story is clear
- merch and purchase moments feel believable
- placeholder flows are honest and lightweight
- motion, accessibility, and performance stay controlled

---

## Final principle
Choose the fastest believable path to a strong demo.

If a feature does not make the pitch clearer, sharper, or more convincing, defer it.
