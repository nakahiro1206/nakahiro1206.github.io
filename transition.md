Below is a coding-agent-ready implementation checklist for a full application-view transition where `root.tsx` replaces `<Main />` with `<Hobby />`.

## Objective

When the user reaches the bottom of `<Main />` and continues scrolling:

1. Lock normal scrolling.
2. Run a professional full-screen GSAP transition.
3. Replace `<Main />` with `<Hobby />`.
4. Animate `<Hobby />` into view.
5. Restore scrolling at the top of the hobby page.

Do not render both full pages permanently. Keep only a temporary transition overlay mounted during the switch.

---

# Implementation TODO

## 1. Define the application view state

* [ ] Add an application-level view type.

```ts
export type AppView = "main" | "hobby";
```

* [ ] Add a transition phase type.

```ts
export type TransitionPhase =
  | "idle"
  | "leaving-main"
  | "switching"
  | "entering-hobby";
```

* [ ] Store the active view and transition phase in `root.tsx`.
* [ ] Prevent transition requests while another transition is running.
* [ ] Add a function such as:

```ts
navigateToHobby(): Promise<void>
```

* [ ] Optionally add a reverse transition:

```ts
navigateToMain(): Promise<void>
```

---

## 2. Refactor `root.tsx`

Target structure:

```tsx
function Root() {
  const [activeView, setActiveView] = useState<AppView>("main");
  const [transitionPhase, setTransitionPhase] =
    useState<TransitionPhase>("idle");

  return (
    <AppShell>
      {activeView === "main" && (
        <Main onRequestHobby={navigateToHobby} />
      )}

      {activeView === "hobby" && (
        <Hobby onRequestMain={navigateToMain} />
      )}

      <PageTransition phase={transitionPhase} />
    </AppShell>
  );
}
```

* [ ] Ensure `<PageTransition />` is rendered outside the active page component.
* [ ] Give the transition overlay the highest application `z-index`.
* [ ] Keep the overlay mounted only while needed, or keep it mounted with `pointer-events: none` while idle.
* [ ] Ensure the outgoing page remains mounted until its exit animation is complete.
* [ ] Switch `activeView` only while the screen is fully covered.
* [ ] Mount the incoming page behind the transition overlay.
* [ ] Reveal the incoming page after React has committed the new component.

---

## 3. Build a centralized transition controller

Create:

```txt
src/transitions/
  PageTransition.tsx
  pageTransition.types.ts
  pageTransition.css
```

* [ ] Expose imperative transition methods using `forwardRef` and `useImperativeHandle`, or control the overlay through transition phase props.
* [ ] Recommended API:

```ts
export interface PageTransitionHandle {
  cover(): Promise<void>;
  reveal(): Promise<void>;
}
```

* [ ] Resolve each promise when its GSAP timeline finishes.
* [ ] Do not place page-switching state updates inside deeply nested visual components.
* [ ] Keep navigation orchestration in `root.tsx`.

Recommended flow:

```ts
const navigateToHobby = async () => {
  if (transitionPhase !== "idle") return;

  setTransitionPhase("leaving-main");
  lockScroll();

  await transitionRef.current?.cover();

  setTransitionPhase("switching");
  setActiveView("hobby");

  await waitForNextPaint();

  window.scrollTo({ top: 0, behavior: "instant" });

  setTransitionPhase("entering-hobby");
  await transitionRef.current?.reveal();

  unlockScroll();
  setTransitionPhase("idle");
};
```

* [ ] Implement `waitForNextPaint()` with one or two `requestAnimationFrame` calls.

```ts
const waitForNextPaint = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
```

---

## 4. Create the professional transition design

Use a restrained “sealed archive” visual rather than a game-like portal.

Recommended visual sequence:

* [ ] A dark neutral overlay rises from the bottom.
* [ ] A thin border or aperture closes toward the center.
* [ ] Small label appears: `PRIVATE COLLECTION`.
* [ ] Main heading appears: `Entering Hobby Archive`.
* [ ] A subtle progress line completes.
* [ ] The application view switches while the overlay is opaque.
* [ ] The overlay separates vertically or fades away.
* [ ] The Hobby page title enters with a small upward motion.

Avoid:

* Excessive particles.
* Bright fantasy gradients.
* Long transition durations.
* Large 3D models on every visit.
* Audio without explicit user control.

Suggested timing:

```txt
Cover outgoing page: 0.8–1.1 seconds
Component switch: while fully covered
Reveal incoming page: 0.7–1.0 seconds
Total: approximately 1.6–2.1 seconds
```

---

## 5. Implement the GSAP overlay timeline

* [ ] Register GSAP once.
* [ ] Use `@gsap/react` and `useGSAP()` inside `PageTransition`.
* [ ] Create separate cover and reveal timelines.
* [ ] Start timelines in a paused state.
* [ ] Kill timelines during component cleanup.
* [ ] Scope selectors to the transition component.

Example structure:

```tsx
<div
  ref={overlayRef}
  className="page-transition"
  aria-hidden={phase === "idle"}
>
  <div className="page-transition__panel page-transition__panel--top" />
  <div className="page-transition__panel page-transition__panel--bottom" />

  <div className="page-transition__content">
    <span className="page-transition__eyebrow">
      Private Collection
    </span>

    <p className="page-transition__title">
      Entering Hobby Archive
    </p>

    <div className="page-transition__progress">
      <div
        ref={progressRef}
        className="page-transition__progress-bar"
      />
    </div>
  </div>
</div>
```

* [ ] Initial overlay state must not block the page.
* [ ] During `cover()`, enable pointer events immediately.
* [ ] At the end of `reveal()`, set overlay visibility and pointer events back to idle.
* [ ] Use `autoAlpha` instead of separately animating opacity and visibility.

---

## 6. Add the bottom-of-page trigger to `<Main />`

Create a dedicated component:

```txt
src/components/hobby-entry/HobbyEntryGate.tsx
```

Suggested props:

```ts
interface HobbyEntryGateProps {
  onEnter: () => void;
  disabled?: boolean;
}
```

* [ ] Place the gate after the final normal content section.
* [ ] Make the gate visually consistent with the professional portfolio.
* [ ] Include an explicit button in addition to scroll detection.

Example copy:

```txt
Personal Archive
A private collection of projects, interests, and experiments.

Continue scrolling or select “Enter archive.”
```

* [ ] Provide a visible `Enter archive` button.
* [ ] Trigger the same transition from both the button and scroll gesture.
* [ ] Disable the button while transitioning.
* [ ] Do not rely exclusively on scroll direction for navigation.

---

## 7. Detect deliberate scrolling at the bottom

Use a threshold rather than triggering immediately when the section enters the viewport.

* [ ] Detect when the gate is fully or mostly visible.
* [ ] Accumulate downward wheel or touch movement.
* [ ] Trigger only after the accumulated movement passes a threshold.
* [ ] Reset accumulated movement when the user scrolls upward.
* [ ] Trigger only once per visit.
* [ ] Remove wheel and touch listeners during cleanup.
* [ ] Use non-passive listeners only when scroll prevention is required.

Suggested behavior:

```ts
const REQUIRED_SCROLL_INTENT = 180;
```

Pseudo-logic:

```ts
if (!gateIsActive || transitionInProgress) return;

if (deltaY > 0) {
  accumulatedScroll += deltaY;
}

if (deltaY < 0) {
  accumulatedScroll = Math.max(0, accumulatedScroll + deltaY);
}

if (accumulatedScroll >= REQUIRED_SCROLL_INTENT) {
  onEnter();
}
```

* [ ] Support trackpads, mouse wheels, keyboard users, and touch users.
* [ ] For keyboard input, support `Enter`, `Space`, `PageDown`, and `ArrowDown` while the gate is focused.
* [ ] Do not hijack scrolling before the user reaches the final gate.

---

## 8. Manage scroll locking

Create utilities:

```txt
src/utils/scrollLock.ts
```

* [ ] Save the current scroll position before locking.
* [ ] Lock the body without causing layout shift.
* [ ] Preserve scrollbar width.
* [ ] Restore body styles after the transition.
* [ ] Ensure scroll unlock runs even if animation throws or is interrupted.

Recommended pattern:

```ts
let savedScrollY = 0;

export function lockScroll() {
  savedScrollY = window.scrollY;

  document.body.style.position = "fixed";
  document.body.style.top = `-${savedScrollY}px`;
  document.body.style.width = "100%";
}

export function unlockScroll(options?: { restore?: boolean }) {
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.width = "";

  if (options?.restore) {
    window.scrollTo(0, savedScrollY);
  }
}
```

For the Main → Hobby transition:

* [ ] Do not restore the old Main scroll position.
* [ ] Set the Hobby page to `scrollY = 0`.
* [ ] Store the old Main position separately only if reverse navigation should restore it.

---

## 9. Prepare `<Hobby />` for entry animation

* [ ] Give the top-level Hobby element a stable ref.
* [ ] Set its initial visual state before the overlay reveals it.
* [ ] Animate only key introductory elements.
* [ ] Avoid animating the entire document with expensive filters.

Recommended elements:

```tsx
<section ref={heroRef} className="hobby-hero">
  <p data-hobby-eyebrow>Personal Archive</p>
  <h1 data-hobby-title>Hobbies and Experiments</h1>
  <p data-hobby-description>...</p>
</section>
```

Suggested entry:

```ts
gsap.fromTo(
  "[data-hobby-title]",
  { y: 28, autoAlpha: 0 },
  { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out" }
);
```

* [ ] Start the Hobby animation shortly before the transition overlay finishes revealing.
* [ ] Do not run the introduction animation on every internal state update.
* [ ] Run it once when `<Hobby />` mounts.

---

## 10. Add optional Drei enhancement

Keep 3D secondary to the navigation architecture.

Recommended professional use:

* A subtle glass artifact.

* A slowly rotating personal object.

* A dimly lit archive sculpture.

* A restrained depth layer behind the transition title.

* [ ] Lazy-load the Three.js scene.

* [ ] Render it only during the transition or in the Hobby hero.

* [ ] Use `React.lazy()` and `Suspense`.

* [ ] Provide a CSS-only fallback.

* [ ] Limit device pixel ratio:

```tsx
<Canvas dpr={[1, 1.5]} />
```

* [ ] Pause or unmount the canvas after the transition if it is not needed.
* [ ] Do not delay navigation while waiting for the model to load.
* [ ] Preload the model before the user reaches the bottom when practical.
* [ ] Use compressed `.glb` assets.
* [ ] Keep the model small enough that the transition still works on mobile connections.

---

## 11. Handle reduced motion

* [ ] Read `prefers-reduced-motion`.
* [ ] Skip scrubbed or large spatial animation for reduced-motion users.
* [ ] Replace the transition with a short crossfade.
* [ ] Preserve the exact same component-switching logic.
* [ ] Ensure the transition completes even when animation duration is zero.

Suggested fallback:

```txt
Fade overlay in: 150 ms
Switch component
Fade overlay out: 150 ms
```

---

## 12. Accessibility requirements

* [ ] Keep an actual button for entering the Hobby page.
* [ ] Give the transition overlay appropriate semantics.
* [ ] Do not announce decorative transition text repeatedly.
* [ ] Mark decorative visual elements with `aria-hidden="true"`.
* [ ] After mounting `<Hobby />`, move focus to its main heading or main container.
* [ ] Add `tabIndex={-1}` to the focus target.
* [ ] Preserve visible focus styles.
* [ ] Do not trap keyboard focus inside the transition overlay.
* [ ] Prevent interaction with the outgoing page while the overlay is active.
* [ ] Add a skip option if the visual sequence becomes longer than approximately two seconds.

Example:

```ts
hobbyHeadingRef.current?.focus({ preventScroll: true });
```

---

## 13. Browser history behavior

Decide whether the page switch should behave like navigation.

Recommended: update the URL even if `root.tsx` performs the component switch.

* [ ] Use `/` for Main.
* [ ] Use `/hobby` for Hobby.
* [ ] On transition completion, update browser history:

```ts
window.history.pushState({}, "", "/hobby");
```

* [ ] Listen for `popstate`.
* [ ] When the user presses Back, switch from Hobby to Main.
* [ ] Decide whether Back uses animation or switches immediately.
* [ ] On initial load, derive `activeView` from `window.location.pathname`.
* [ ] Ensure refreshing `/hobby` renders `<Hobby />` directly.
* [ ] Configure the hosting platform to route `/hobby` to the same SPA entry file.

If a router already exists:

* [ ] Use the router’s navigation API instead of direct `history.pushState`.
* [ ] Keep the visual transition controller independent from the router.

---

## 14. Preserve page state where necessary

Because `<Main />` is unmounted during the switch:

* [ ] Identify state that must survive unmounting.
* [ ] Move persistent state into `root.tsx`, context, Zustand, Redux, or another store.
* [ ] Store Main scroll position before switching.
* [ ] Restore it when returning from Hobby.
* [ ] Preserve form data if the Main page contains unfinished forms.
* [ ] Do not keep expensive Main components mounted solely to preserve local state.

Potential persistent state:

```ts
interface MainViewState {
  scrollY: number;
  selectedProjectId?: string;
  filter?: string;
}
```

---

## 15. Error and interruption handling

* [ ] Wrap the navigation sequence in `try/finally`.
* [ ] Always unlock scrolling in `finally`.
* [ ] Reset the transition overlay if the animation is interrupted.
* [ ] Kill active GSAP timelines before starting a replacement.
* [ ] Prevent rapid repeated button presses.
* [ ] Handle component unmounting during the animation.
* [ ] Ensure the page never remains covered after an exception.

Example:

```ts
try {
  lockScroll();
  await transitionRef.current?.cover();
  setActiveView("hobby");
  await waitForNextPaint();
  await transitionRef.current?.reveal();
} finally {
  unlockScroll();
  setTransitionPhase("idle");
}
```

---

## 16. Responsive behavior

* [ ] Test desktop mouse wheel.
* [ ] Test MacBook-style trackpad scrolling.
* [ ] Test iOS touch scrolling.
* [ ] Test Android touch scrolling.
* [ ] Use `100dvh` or `100svh` where appropriate.
* [ ] Avoid relying only on `100vh`.
* [ ] Adjust transition typography for narrow screens.
* [ ] Ensure the explicit entry button remains visible above mobile browser controls.
* [ ] Disable expensive Three.js effects on low-powered devices if necessary.

---

## 17. Suggested file structure

```txt
src/
  root.tsx

  pages/
    Main/
      Main.tsx
      Main.css

    Hobby/
      Hobby.tsx
      Hobby.css

  components/
    hobby-entry/
      HobbyEntryGate.tsx
      HobbyEntryGate.css

    page-transition/
      PageTransition.tsx
      PageTransition.css
      PageTransition.types.ts

  hooks/
    useBottomScrollIntent.ts
    usePrefersReducedMotion.ts

  utils/
    scrollLock.ts
    waitForNextPaint.ts

  store/
    navigationStore.ts
```

A store is optional. For a small application, state in `root.tsx` is sufficient.

---

# Recommended transition state flow

```txt
MAIN / IDLE
    ↓ user deliberately scrolls beyond bottom
LEAVING MAIN
    ↓ overlay fully covers viewport
SWITCHING
    ↓ root replaces Main with Hobby
ENTERING HOBBY
    ↓ overlay reveals Hobby
HOBBY / IDLE
```

Do not switch components before the overlay fully covers the viewport. Otherwise, users may see an empty frame or layout flash.

---

# Acceptance criteria

* [ ] Scrolling past the bottom of Main triggers the transition only after deliberate continued scrolling.
* [ ] A visible button provides the same navigation behavior.
* [ ] Main remains visible until the transition overlay completely covers it.
* [ ] `root.tsx` replaces `<Main />` with `<Hobby />` while the viewport is covered.
* [ ] Hobby is mounted and positioned at the top before reveal.
* [ ] No white flash, layout flash, or unstyled frame appears.
* [ ] Scrolling is locked only during the transition.
* [ ] Repeated transition requests are ignored.
* [ ] Keyboard and touch navigation work.
* [ ] Reduced-motion users receive a simple crossfade.
* [ ] Browser Back behavior is defined and tested.
* [ ] Refreshing the Hobby URL renders the correct page.
* [ ] All GSAP timelines and event listeners are cleaned up.
* [ ] The transition remains usable when the Drei asset fails to load.
* [ ] The application returns to a valid interactive state after animation interruption.

## Primary instruction for the coding agent

Implement the component switch as a controlled application-level navigation transaction:

```txt
cover viewport → replace root component → wait for render →
reset scroll/focus → reveal new component → unlock interaction
```

The transition animation must never be responsible for deciding which page is active. `root.tsx` owns navigation state; GSAP only controls the visual cover and reveal.
