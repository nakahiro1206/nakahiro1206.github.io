import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import gsap from "gsap";
import {
  overlay,
  frame,
  panelTop,
  panelBottom,
  content,
  eyebrow,
  title,
} from "./styles.css";

export interface PageTransitionHandle {
  cover: () => Promise<void>;
  reveal: () => Promise<void>;
}

// This transition is a decorative flourish on a personal portfolio, not
// load-bearing navigation, so it intentionally ignores prefers-reduced-motion
// and always plays the full sequence rather than falling back to a crossfade.
export const PageTransition = forwardRef<PageTransitionHandle>((_props, ref) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const panelTopRef = useRef<HTMLDivElement>(null);
  const panelBottomRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [isActive, setIsActive] = useState(false);

  useImperativeHandle(ref, () => ({
    cover: () =>
      new Promise<void>((resolve) => {
        timelineRef.current?.kill();
        setIsActive(true);

        requestAnimationFrame(() => {
          // Reset to the baseline "sealed" state before every cover(), since
          // reveal() leaves the frame expanded and the panels split apart.
          gsap.set(frameRef.current, {
            clearProps: "width,height,borderRadius",
            scale: 0.2,
            autoAlpha: 0,
          });
          gsap.set([panelTopRef.current, panelBottomRef.current], { yPercent: 0 });
          gsap.set(titleRef.current, { y: 18, autoAlpha: 0 });

          const tl = gsap.timeline({ onComplete: resolve });
          timelineRef.current = tl;

          tl.set(overlayRef.current, { autoAlpha: 1 })
            .to(frameRef.current, {
              scale: 1,
              autoAlpha: 1,
              duration: 0.5,
              ease: "power3.out",
            })
            .to(frameRef.current, {
              width: "100vw",
              height: "100dvh",
              borderRadius: 0,
              duration: 0.8,
              ease: "expo.inOut",
            })
            .fromTo(
              titleRef.current,
              { y: 18, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.4, ease: "power2.out" },
              "-=0.3"
            )
            // Hold on the fully-sealed frame for a beat — reveal() fires the
            // instant cover() resolves, so without this pause the title
            // barely registers before the curtain splits.
            .to({}, { duration: 0.5 });
        });
      }),

    reveal: () =>
      new Promise<void>((resolve) => {
        timelineRef.current?.kill();

        const tl = gsap.timeline({
          onComplete: () => {
            setIsActive(false);
            resolve();
          },
        });
        timelineRef.current = tl;

        const hobbyHero = document.querySelectorAll("[data-hobby-hero] > *");

        tl.to(titleRef.current, { y: -12, autoAlpha: 0, duration: 0.3, ease: "power2.in" })
          .to(
            panelTopRef.current,
            { yPercent: -100, duration: 0.8, ease: "power4.inOut" },
            "-=0.1"
          )
          .to(panelBottomRef.current, { yPercent: 100, duration: 0.8, ease: "power4.inOut" }, "<");

        if (hobbyHero.length > 0) {
          tl.fromTo(
            hobbyHero,
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" },
            "-=0.55"
          );
        }

        tl.set(overlayRef.current, { autoAlpha: 0 });
      }),
  }));

  return (
    <div
      ref={overlayRef}
      className={overlay}
      aria-hidden="true"
      style={{ pointerEvents: isActive ? "auto" : "none" }}
    >
      <div ref={frameRef} className={frame}>
        <div ref={panelTopRef} className={panelTop} />
        <div ref={panelBottomRef} className={panelBottom} />
        <div className={content}>
          <span className={eyebrow}>Private Collection</span>
          <p ref={titleRef} className={title}>
            Entering Hobby Archive
          </p>
        </div>
      </div>
    </div>
  );
});

PageTransition.displayName = "PageTransition";
