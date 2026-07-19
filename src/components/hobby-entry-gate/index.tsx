import { useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";
import gsap from "gsap";
import { section, sectionLabel, bodyText } from "@/components/app/styles.css";
import { gate, progressTrack, progressBar } from "./styles.css";

const REQUIRED_SCROLL_INTENT = 220;
const ACTIVE_INTERSECTION_RATIO = 0.6;
const KEYBOARD_STEP = 60;

interface HobbyEntryGateProps {
  onEnter: () => void;
  disabled?: boolean;
}

export const HobbyEntryGate = ({ onEnter, disabled }: HobbyEntryGateProps) => {
  const containerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const isActiveRef = useRef(false);
  const accumulatedRef = useRef(0);
  const firedRef = useRef(false);
  const touchYRef = useRef<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isActiveRef.current =
          entry.isIntersecting && entry.intersectionRatio >= ACTIVE_INTERSECTION_RATIO;
      },
      { threshold: [0, ACTIVE_INTERSECTION_RATIO, 1] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const tryEnter = () => {
    if (firedRef.current || disabled) return;
    firedRef.current = true;
    onEnter();
  };

  const accumulate = (deltaY: number) => {
    if (!isActiveRef.current || disabled || firedRef.current) return;

    accumulatedRef.current = Math.max(0, accumulatedRef.current + deltaY);
    const ratio = Math.min(1, accumulatedRef.current / REQUIRED_SCROLL_INTENT);
    gsap.set(progressBarRef.current, { scaleX: ratio });

    if (accumulatedRef.current >= REQUIRED_SCROLL_INTENT) {
      tryEnter();
    }
  };

  useEffect(() => {
    if (disabled) return;

    const onWheel = (e: WheelEvent) => accumulate(e.deltaY);

    const onTouchStart = (e: TouchEvent) => {
      touchYRef.current = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchYRef.current === null) return;
      const currentY = e.touches[0]?.clientY;
      if (currentY === undefined) return;
      accumulate(touchYRef.current - currentY);
      touchYRef.current = currentY;
    };
    const onTouchEnd = () => {
      touchYRef.current = null;
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled]);

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (disabled || firedRef.current) return;

    if (e.key === "ArrowDown" || e.key === "PageDown") {
      e.preventDefault();
      isActiveRef.current = true;
      accumulate(KEYBOARD_STEP);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      tryEnter();
    }
  };

  return (
    <section
      ref={containerRef}
      className={`${section} ${gate}`}
      data-animate="section"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Enter personal archive"
    >
      <p className={sectionLabel}>Personal Archive</p>
      <p className={bodyText}>
        A private collection of projects, interests, and experiments. Continue
        scrolling to enter.
      </p>
      {/* <button
        type="button"
        className={enterButton}
        onClick={tryEnter}
        disabled={disabled}
      >
        Enter archive
      </button> */}
      <div className={progressTrack} aria-hidden="true">
        <div ref={progressBarRef} className={progressBar} />
      </div>
    </section>
  );
};
