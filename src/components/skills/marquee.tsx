import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { TechEntry } from "./data";
import { dedupeSvgIds } from "./dedupe-svg-ids";
import { marqueeViewport, marqueeTrack, techItem, techItemLabel } from "./styles.css";

type Props = {
  items: TechEntry[];
  direction?: "left" | "right";
  pxPerSecond?: number;
};

export const TechMarquee = ({ items, direction = "left", pxPerSecond = 28 }: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const container = track?.parentElement;
    if (!track || !container) return;

    dedupeSvgIds(track);

    let tween: gsap.core.Tween | undefined;
    const ctx = gsap.context(() => {
      const setWidth = track.scrollWidth / 2;
      const duration = setWidth / pxPerSecond;

      tween = gsap.fromTo(
        track,
        { xPercent: direction === "left" ? 0 : -50 },
        {
          xPercent: direction === "left" ? -50 : 0,
          duration,
          ease: "none",
          repeat: -1,
        }
      );

      // slow, gentle wave rippling across the icons
      gsap.to(track.querySelectorAll(`.${techItem}`), {
        y: -4,
        duration: 2.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.18,
      });
    });

    const pause = () => tween?.pause();
    const resume = () => tween?.play();
    container.addEventListener("mouseenter", pause);
    container.addEventListener("mouseleave", resume);

    return () => {
      container.removeEventListener("mouseenter", pause);
      container.removeEventListener("mouseleave", resume);
      ctx.revert();
    };
  }, [items, direction, pxPerSecond]);

  return (
    <div className={marqueeViewport}>
      <div className={marqueeTrack} ref={trackRef}>
        {[0, 1].map((copy) =>
          items.map((entry) => (
            <div key={`${copy}-${entry.label}`} className={techItem}>
              {entry.icon}
              <span className={techItemLabel}>{entry.label}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
