import { useEffect, useRef } from "react";
import { registerFocusTarget, usePageStore } from "@/stores/page-store";
import { BongoCat } from "@/components/bongo-cat";
import { Seal } from "@/components/seal";
import { DotconfigTree } from "@/components/dotconfig-tree";
import { page, backLink, content, eyebrow, heading } from "./styles.css";

export const Hobby = () => {
  const navigateToMain = usePageStore((state) => state.navigateToMain);
  const transitionPhase = usePageStore((state) => state.transitionPhase);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    registerFocusTarget("hobby", headingRef.current);
    return () => registerFocusTarget("hobby", null);
  }, []);

  return (
    <main className={page}>
      <button
        className={backLink}
        onClick={() => navigateToMain()}
        disabled={transitionPhase !== "idle"}
      >
        ← Back
      </button>
      <div className={content}>
        {/* Animated in by PageTransition's reveal() as the curtain panels split. */}
        <div data-hobby-hero>
          <p className={eyebrow}>Personal Archive</p>
          <h1 className={heading} ref={headingRef} tabIndex={-1}>
            Hobbies and Experiments
          </h1>
        </div>
        <DotconfigTree />
        <BongoCat />
        <Seal />
      </div>
    </main>
  );
};
