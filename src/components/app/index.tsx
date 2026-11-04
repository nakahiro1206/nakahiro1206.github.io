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
import { HobbyEntryGate } from "@/components/hobby-entry-gate";
import { registerFocusTarget, usePageStore } from "@/stores/page-store";

gsap.registerPlugin(ScrollTrigger);

export const App = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const navigateToHobby = usePageStore((state) => state.navigateToHobby);
  const transitionPhase = usePageStore((state) => state.transitionPhase);
  const isTransitioning = transitionPhase !== "idle";

  useEffect(() => {
    registerFocusTarget("main", headingRef.current);
    return () => registerFocusTarget("main", null);
  }, []);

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
          <h1 className={name} ref={headingRef} tabIndex={-1}>
            Hiroki Nakano
          </h1>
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
              <p className={entryTitle}>Ph.D. in Computer Science</p>
              <p className={entryMeta}>University of Tokyo · Oct 2026 – Present</p>
            </li>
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
              <p className={entryTitle}>Reviewer — Behaviour &amp; Information Technology</p>
              <p className={entryMeta}>2026</p>
            </li>
            <li>
              <p className={entryTitle}>Reviewer — Ethics and Behavior</p>
              <p className={entryMeta}>2026</p>
            </li>
          </ul>
        </section>

        <Publications />

        <section className={section} data-animate="section">
          <p className={sectionLabel}>Awards & Fellowships</p>
          <ul className={entryList}>
            <li>
              <p className={entryTitle}>
                SPRING GX Fellowship — Next-Generation Researcher Challenging
                Research Program (JST)
              </p>
              <p className={entryMeta}>
                University of Tokyo · Oct 2026 – Present ·{" "}
                <a
                  href="https://spring-gx.adm.s.u-tokyo.ac.jp/en/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  spring-gx.adm.s.u-tokyo.ac.jp
                </a>
              </p>
            </li>
            <li>
              <p className={entryTitle}>
                Distinguished Project Award — UBISS 2025, 13th International UBI
                Summer School
              </p>
              <p className={entryMeta}>
                Sebastien Charroud, Hiroki Nakano, Hongyue Xu ·{" "}
                <a
                  href="https://ubicomp.oulu.fi/ubiss2025"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ubicomp.oulu.fi/ubiss2025
                </a>
              </p>
            </li>
            <li>
              <p className={entryTitle}>
                Outerport Special Award (250 USD) — Transpose Platform AI
                Hackathon
              </p>
              <p className={entryMeta}>
                Jul 2026 ·{" "}
                <a
                  href="https://www.linkedin.com/posts/kyoske_photos-are-up-thank-you-all-so-much-for-ugcPost-7480442182978404352-c7j_/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn post
                </a>
              </p>
            </li>
          </ul>
        </section>

        <Skills />

        <HobbyEntryGate onEnter={navigateToHobby} disabled={isTransitioning} />
      </main>
    </>
  );
};
