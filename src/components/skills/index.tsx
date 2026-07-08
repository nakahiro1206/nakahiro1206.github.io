import { techEntries } from "./data";
import { TechMarquee } from "./marquee";
import { section, sectionLabel } from "@/components/app/styles.css";

const rowOne = techEntries.filter((_, i) => i % 2 === 0);
const rowTwo = techEntries.filter((_, i) => i % 2 === 1);

export const Skills = () => {
  return (
    <section className={section} data-animate="section">
      <p className={sectionLabel}>Tech Stack</p>
      <TechMarquee items={rowOne} direction="left" pxPerSecond={26} />
      <TechMarquee items={rowTwo} direction="right" pxPerSecond={22} />
    </section>
  );
};
