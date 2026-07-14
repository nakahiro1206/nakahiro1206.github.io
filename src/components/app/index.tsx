import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Scene } from "../scene";
import {
  page,
  header,
  name,
  subtitle,
  section,
  sectionLabel,
  bodyText,
  entryList,
  entryTitle,
  entryMeta,
  divider,
  socialLinks,
  socialLink,
} from "./styles.css";
import { Skills } from "@/components/skills";
import GithubOriginal from "@devicon/react/github/original";
import LinkedinOriginal from "@devicon/react/linkedin/plain";
import { Publications } from "@/components/publications";
import { BongoCat } from "@/components/bongo-cat";
import { RetrievalLab } from "@/components/retrieval-lab";

gsap.registerPlugin(ScrollTrigger);

export const App = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-animate='header']", { opacity: 0, y: 24, duration: 0.8 })
        .from(
          "[data-animate='divider']",
          { scaleX: 0, transformOrigin: "left center", duration: 0.7 },
          "-=0.3"
        );

      // Scroll-triggered section animations
      gsap.utils.toArray<HTMLElement>("[data-animate='section']").forEach((el) => {
        const label = el.firstElementChild as HTMLElement | null;
        const rest = Array.from(el.children).slice(1) as HTMLElement[];

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            toggleActions: "play none none none",
          },
        });

        if (label) {
          tl.from(label, {
            clipPath: "inset(0 100% 0 0)",
            duration: 0.5,
            ease: "power3.out",
          });
        }

        if (rest.length > 0) {
          tl.from(
            rest,
            {
              opacity: 0,
              y: 22,
              duration: 0.55,
              stagger: 0.07,
              ease: "power3.out",
            },
            "-=0.25"
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Scene />
      <main className={page} ref={containerRef}>
        <header className={header} data-animate="header">
          <h1 className={name}>Hiroki Nakano</h1>
          <p className={subtitle}>HCI Researcher · University of Tokyo</p>
          <div className={socialLinks}>
            <a
              className={socialLink}
              href="https://github.com/nakahiro1206"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <GithubOriginal size="20px" />
            </a>
            <a
              className={socialLink}
              href="https://www.linkedin.com/in/nakano-hiroki-749322361"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinOriginal size="20px" />
            </a>
            <a
              className={socialLink}
              href="https://orcid.org/0009-0001-9944-3754"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ORCID"
            >
              <img src="/orcid-logo.png" alt="ORCID" width={20} height={20} />
            </a>
          </div>
        </header>

        <hr className={divider} data-animate="divider" />

        <section className={section} data-animate="section">
          <p className={sectionLabel}>About</p>
          <p className={bodyText}>
            I am a master's student in Computer Science at the University of Tokyo.
            My research focuses on AI-mediated communication — how AI systems shape,
            alter, and mediate the way people communicate and perceive each other.
          </p>
        </section>

        <section className={section} data-animate="section">
          <p className={sectionLabel}>Experience</p>
          <ul className={entryList}>
            <li>
              <p className={entryTitle}>Research Intern — Omron Sinic X</p>
              <p className={entryMeta}>Apr 2026 – Present</p>
            </li>
          </ul>
        </section>

        <section className={section} data-animate="section">
          <p className={sectionLabel}>Education</p>
          <ul className={entryList}>
            <li>
              <p className={entryTitle}>M.S. in Computer Science</p>
              <p className={entryMeta}>University of Tokyo</p>
            </li>
          </ul>
        </section>

        <section className={section} data-animate="section">
          <p className={sectionLabel}>Peer Review</p>
          <ul className={entryList}>
            <li>
              <p className={entryTitle}>Reviewer — Ethics and Behavior</p>
              <p className={entryMeta}>2026</p>
            </li>
          </ul>
        </section>

        <Publications />
        <Skills />
        <BongoCat />
        <RetrievalLab />
      </main>
    </>
  );
};
