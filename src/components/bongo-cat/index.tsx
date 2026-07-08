import GithubOriginal from "@devicon/react/github/original";
import { useCallback, useEffect, useRef, useState } from "react";
import { section, sectionLabel, bodyText } from "../app/styles.css";
import { CatViewer } from "./cat-viewer";
import { ExpressionSelector } from "./expression-selector";
import { useAnimationEventPublisher } from "./hooks/live2d-motion";
import { useCatViewer } from "./hooks/hand-control";
import { useCatModelRenderer } from "./hooks/model-render";
import { useEventPublisher, useEventSubscriber } from "./hooks/use-event-bus";
import { type Live2DEvent, live2dEventBus } from "./lib/event-handle";
import { ModelToggle } from "./model-toggle";
import { MotionSelector } from "./motion-selector";
import { useCatStore } from "./stores/cat-store";
import { attributionLink, hint, toolbar, widget } from "./styles.css";

function BongoCatWidget() {
  const { availableMotions, availableExpressions } = useCatStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);
  const canvasRef = useCallback((node: HTMLCanvasElement | null) => {
    setCanvasEl(node);
  }, []);

  const emit = useCallback((event: Live2DEvent) => {
    live2dEventBus.emit(event);
  }, []);
  const { emitExpressionByName, emitMotionByName } =
    useAnimationEventPublisher(emit);

  useCatModelRenderer(canvasEl);
  useEventPublisher(containerRef, emit);
  useEventSubscriber();
  useCatViewer();

  return (
    <>
      <div className={widget} ref={containerRef}>
        <CatViewer canvasRef={canvasRef} />
      </div>
      <div className={toolbar}>
        <ModelToggle />
        <MotionSelector
          availableMotions={availableMotions}
          triggerMotion={emitMotionByName}
        />
        <ExpressionSelector
          availableExpressions={availableExpressions}
          triggerExpression={emitExpressionByName}
        />
      </div>
    </>
  );
}

export const BongoCat = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={section} data-animate="section" ref={sectionRef}>
      <p className={sectionLabel}>Hobby Projects</p>
      <p className={bodyText}>
        Bongo Cat — a Live2D pet whose paws react to your keystrokes and mouse position,
        and whose eyes follow your cursor. This widget supports cross-tab communication, so you can open multiple windows and have the cat synchronize its reactions across them.
      </p>
      <p className={hint}>
        Inspired by{" "}
        <a
          className={attributionLink}
          href="https://github.com/liwenka1/bongo-cat-next"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GithubOriginal size="14px" />
          bongo-cat-next
        </a>
      </p>
      {visible && <BongoCatWidget />}
    </section>
  );
};
