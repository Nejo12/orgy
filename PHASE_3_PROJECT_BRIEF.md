## Important Note

Although the architecture supports a production build, the current goal of this phase is a **high-impact demo presentation**.

Development decisions should prioritize:

- visual appeal
- artist-focused features
- demo storytelling

rather than production infrastructure.

Production hardening (checkout reliability, webhook robustness, order management, etc.) will be addressed in the full implementation phase if the project proceeds.

Treat Phase 3 work as **demo-first delivery**: keep features believable and cohesive for presentation, while deferring non-essential hardening unless it is required for the demo to function.

# Phase 3 — Commerce Foundation and Premium Cart Experience

## Project
Streetshop.at redesign / rebuild for King Orgasmus brand

## Phase objective
Build a production-ready shopping cart and checkout foundation that feels premium, dark, controlled, and smooth without becoming over-designed, gimmicky, or fragile.

This phase is about:
- making shopping work reliably
- making cart interactions feel polished
- integrating payment safely
- persisting completed orders cleanly
- keeping scope tight enough to ship

This phase is not about flashy gimmicks.

---

## Core product goal

Create a shopping experience that feels:
- premium
- sharp
- dark
- modern
- mobile-friendly
- effortless to use

The user should be able to:
- add products to cart
- edit quantities
- remove items
- review cart
- go to checkout
- complete payment
- land on a clear success page
- have the order saved correctly

---

## Phase 3 scope

### In scope
- Zustand cart store
- localStorage cart persistence
- cart totals calculation
- add/update/remove/clear cart actions
- header cart badge
- cart drawer
- full cart page
- Stripe Checkout integration
- Stripe webhook handling
- order persistence in Sanity
- order success page
- reduced-motion support
- core accessibility
- unit and integration testing
- one real browser end-to-end purchase flow

### Out of scope for initial Phase 3 release
- Stripe Payment Element custom card form
- email notifications
- advanced upsells
- bundles
- related products
- wishlist
- loyalty/accounts
- GSAP
- confetti
- magnetic hover
- fly-to-cart animation
- over-stylized motion flourishes

---

## Technical decisions

### Payment strategy
Use Stripe Checkout, not Stripe Payment Element.

Reason:
- faster to implement
- less custom payment UI complexity
- safer for a friend/client build
- easier to validate and maintain
- cleaner webhook-based order completion flow

### CMS/data strategy
Sanity is used for:
- product content
- categories
- homepage content
- settings
- order records for admin visibility

Sanity is not the payment source of truth.

Source of truth for payment:
- Stripe payment/session data
- Stripe webhook confirmation

Sanity should store an order snapshot after successful payment.

---

## UX direction

### Design tone
- dark and refined
- minimal but not sterile
- bold typography
- controlled motion
- strong visual hierarchy
- clean spacing
- premium product presentation

### Motion philosophy
Animation should support clarity, not steal attention.

Use:
- fade
- slide
- slight scale
- subtle stagger
- polished drawer transitions
- elegant loading states

Avoid:
- excessive bounce
- noisy wiggles
- gimmicky glows
- too many simultaneous effects
- novelty interactions that hurt usability

### Motion timing guidelines
- 150–220ms for hover and press states
- 220–320ms for card/image hover
- 280–420ms for drawer and page transitions
- 120–180ms for badge/count updates

Respect `prefers-reduced-motion` everywhere.

---

## Implementation plan

### Step 1 — Testing foundation and commerce types
Create the testing setup and the shared cart/order types before building UI.

Deliverables:
- Vitest setup
- Testing Library setup
- test utilities
- cart type definitions
- order payload types
- shared commerce helpers if needed

Success criteria:
- tests run successfully
- baseline testing workflow is ready
- cart and order types are stable enough for implementation

---

### Step 2 — Cart state management
Build the commerce state layer first.

Deliverables:
- `src/store/cartStore.ts`
- `src/types/cart.ts`

Store capabilities:
- add item to cart
- update quantity
- remove item
- clear cart
- persist to localStorage
- compute subtotal
- compute shipping placeholder or logic
- compute total
- expose total item count

Requirements:
- predictable API
- no duplicated logic inside components
- easy to unit test
- resilient across page refreshes

Success criteria:
- cart state survives reload
- quantities update correctly
- totals are accurate
- tests cover critical cart behavior

---

### Step 3 — Header cart badge and add-to-cart flow
Connect product pages/cards to cart behavior.

Deliverables:
- `CartIcon`
- `AddToCartButton`
- header integration

Features:
- dynamic cart badge
- add-to-cart action
- disabled/out-of-stock state
- loading and success feedback
- subtle animated feedback

Success criteria:
- user can add product from product view
- badge updates instantly
- interaction feels responsive and premium
- works well on mobile and keyboard navigation

---

### Step 4 — Cart drawer and cart components
Build the main cart interaction layer.

Deliverables:
- `CartDrawer`
- `CartItem`
- `CartSummary`

Features:
- right-side drawer
- backdrop overlay
- close on ESC
- close on backdrop click
- quantity controls
- remove item action
- empty state
- summary totals
- CTA to cart page / checkout

Success criteria:
- drawer feels smooth and stable
- no layout jumps
- quantity and removal updates reflect immediately
- component behavior is testable and accessible

---

### Step 5 — Full cart page
Build a full-page cart for users who want a larger review surface.

Deliverables:
- `src/app/cart/page.tsx`

Features:
- full cart list
- item details
- quantity controls
- remove action
- clear cart / empty handling
- proceed-to-checkout CTA
- continue shopping CTA

Success criteria:
- cart page is cleaner and easier to review than the drawer
- mobile layout is usable
- large carts remain readable

---

### Step 6 — Checkout session flow
Start checkout with Stripe Checkout.

Deliverables:
- `src/lib/stripe.ts`
- `src/app/api/checkout/route.ts`

Features:
- validate incoming cart payload
- create Stripe Checkout Session
- send user to Stripe Checkout
- handle success/cancel return URLs
- fail safely on invalid payloads

Requirements:
- do not trust client prices blindly
- server should use authoritative product/price data where possible
- keep API logic small and testable

Success criteria:
- checkout session is created reliably
- test payment flow works in Stripe test mode
- invalid payloads are rejected cleanly

---

### Step 7 — Webhook and order persistence
Finalize payment and save orders after Stripe confirms completion.

Deliverables:
- `src/app/api/webhooks/stripe/route.ts`
- `sanity/schemas/order.ts`

Webhook responsibilities:
- verify Stripe signature
- handle successful checkout completion event
- write order snapshot to Sanity
- mark payment status correctly
- avoid duplicate writes where possible

Order schema should include:
- order number
- created date
- Stripe session ID
- customer snapshot
- shipping address snapshot
- item snapshot
- quantity snapshot
- unit price snapshot
- subtotal
- shipping
- tax if applicable
- total
- payment status
- fulfillment status

Important rule:
Store snapshots, not only references.
Orders must remain historically correct even if product content changes later.

Success criteria:
- successful Stripe checkout creates a correct Sanity order
- duplicate webhook handling is safely controlled
- order data is historically accurate

---

### Step 8 — Success page
Create a clean post-purchase experience.

Deliverables:
- `src/app/checkout/success/page.tsx`

Features:
- confirmation message
- order confirmation context
- clear next step message
- continue shopping CTA
- refined success-state styling

Success criteria:
- user lands on a reassuring page after payment
- page feels polished, not overdone
- transition from payment to confirmation is seamless

---

## Animation system

### Shared motion utilities
Create:
- `src/lib/animations.ts`

Include only the motion primitives actually needed:
- page fade/slide
- drawer slide
- fade-up
- scale-in
- stagger container
- badge pulse
- reduced-motion helpers

Do not create a giant animation playground.
Keep the animation system minimal, readable, and reusable.

---

## Accessibility requirements
Must-have accessibility support:
- cart drawer closes with ESC
- focus is managed when drawer opens
- buttons have clear labels
- badge has accessible name/context
- quantity controls are keyboard usable
- screen readers receive meaningful cart updates where practical
- reduced motion is respected

---

## Performance requirements
- lazy load heavy cart UI if useful
- avoid unnecessary re-renders in cart updates
- memoize totals/selectors where sensible
- use Framer Motion carefully
- avoid animation-heavy patterns on low-end mobile devices
- keep bundle growth under control

---

## Testing strategy

### Unit and integration tests
Use Vitest for:
- cart store
- helpers/utilities
- animation utility logic
- cart components
- API handler logic where practical

### End-to-end tests
Use Playwright for:
- add to cart
- cart drawer interaction
- cart page flow
- checkout redirect
- success flow after test payment
- webhook/order persistence verification where feasible

### Coverage priority
Focus on critical paths, not vanity coverage:
- cart logic
- checkout session creation
- webhook handling
- order creation
- success path

---

## File targets

### State and types
- `src/store/cartStore.ts`
- `src/types/cart.ts`

### Shared utilities
- `src/lib/animations.ts`
- `src/lib/stripe.ts`

### Components
- `src/components/cart/CartIcon.tsx`
- `src/components/cart/AddToCartButton.tsx`
- `src/components/cart/CartDrawer.tsx`
- `src/components/cart/CartItem.tsx`
- `src/components/cart/CartSummary.tsx`

### Pages and routes
- `src/app/cart/page.tsx`
- `src/app/checkout/success/page.tsx`
- `src/app/api/checkout/route.ts`
- `src/app/api/webhooks/stripe/route.ts`

### Sanity
- `sanity/schemas/order.ts`

### Tests
- unit/component tests alongside core files
- Playwright e2e flow in dedicated e2e directory

---

## Commit strategy

### Rule
Ask for approval before every commit.
Never push to remote automatically.

### Recommended commit sequence

#### Commit 1
Testing setup and commerce types

Message:
`Set up testing infrastructure and commerce types`

#### Commit 2
Cart store and header badge

Message:
`Implement cart store and header cart badge`

#### Commit 3
Cart UI components and motion system

Message:
`Add cart UI components and motion system`

#### Commit 4
Cart page and Stripe checkout session flow

Message:
`Add cart page and Stripe checkout session flow`

#### Commit 5
Webhook, Sanity order persistence, E2E, and docs

Message:
`Persist Stripe orders in Sanity and add end-to-end coverage`

---

## Manual verification checklist

Before considering Phase 3 done, verify:
- product can be added to cart
- cart badge updates correctly
- cart drawer opens and closes smoothly
- quantity can be changed
- item can be removed
- cart persists across refresh
- cart page is usable on mobile
- checkout session is created successfully
- Stripe test payment completes
- webhook creates order in Sanity
- success page displays properly
- reduced motion behaves correctly
- no obvious layout shift or animation jank

---

## Definition of done

Phase 3 is complete when:
- the shopping flow works end to end
- payment is handled through Stripe Checkout
- successful payments create usable order records in Sanity
- the cart experience feels polished and premium
- motion is subtle and controlled
- critical paths are tested
- the implementation is stable enough for real product sales

---

## Final implementation principle

Do not try to make checkout “spectacular.”
Make it feel fast, expensive, and trustworthy.

The storefront can carry attitude.
The commerce flow should carry confidence.
