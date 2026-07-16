import { useState } from "react";
import {
  pubItem,
  pubTitle,
  pubVenue,
  pubAuthors,
  pubAbstract,
  pubFigure,
  pubFigureImg,
  pubToggle,
  pubLinks,
  pubSlideLink,
} from "./styles.css";
import { section, sectionLabel, entryList } from "../app/styles.css";
import { usePageStore } from "@/stores/page-store";

type Paper = {
  title: string;
  venue: string;
  abstract: string;
  url: string;
  authors: string;
  image: string;
  alt: string;
  slide?: string;
};


const papers: Paper[] = [{
  title: "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
  venue: "IUI '26 — Proceedings of the 31st International Conference on Intelligent User Interfaces",
  abstract: [
    "As AI writing support becomes ubiquitous, the question of how disclosing",
    "its use affects reader perception remains critical and underexplored. We",
    "conducted a controlled study with 261 participants to examine how",
    "disclosing varying levels of AI involvement shifts perceptions of the",
    "author across six distinct communicative acts. Our analysis of 990",
    "evaluations reveals that disclosure generally erodes perceived",
    "trustworthiness, caring, competence, and likability, with the most",
    "precipitous declines observed in social and interpersonal writing.",
    "Notably, higher AI literacy mitigates these negative perceptions, leading",
    "to greater tolerance or even appreciation for AI assistance."
  ].join(" "),
  url: "https://dl.acm.org/doi/abs/10.1145/3742413.3789076",
  authors: "Hiroki Nakano, Jo Takezawa, Fabrice Matulic, Chi-Lan Yang, Koji Yatani",
  image: "/paper.png",
  alt: "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
  slide: "/IUI_slides.pdf"
}]

const Publication = ({ paper }: { paper: Paper }) => {
  const [abstractExpanded, setAbstractExpanded] = useState(false);
  const showSlides = usePageStore((state) => state.showSlides);

  return (
    <li className={pubItem}>
      <p className={pubTitle}>
        <a
          href={paper.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {paper.title}
        </a>
      </p>
      <p className={pubVenue}>
        {paper.venue}
      </p>
      <p className={pubAuthors}>
        {paper.authors}
      </p>
      <p className={pubAbstract}>
        {abstractExpanded ?
          paper.abstract : paper.abstract.slice(0, 150).trimEnd() + "…"}{" "}
        <button
          className={pubToggle}
          onClick={() => setAbstractExpanded((v) => !v)}
        >
          {abstractExpanded ? "Show less" : "Show more"}
        </button>
      </p>
      <figure className={pubFigure}>
        <img
          className={pubFigureImg}
          src={paper.image}
          alt={paper.alt}
        />
      </figure>
      {paper.slide && (
        <div className={pubLinks}>
          <button
            className={pubSlideLink}
            onClick={() => showSlides(paper.slide!)}
          >
            View slides →
          </button>
        </div>
      )}
    </li>
  );
};


export const Publications = () => {
  return (
    <section className={section} data-animate="section">
      <p className={sectionLabel}>Publications</p>
      <ul className={entryList}>
        {papers.map((paper, index) => (
          <Publication key={index} paper={paper} />
        ))}
      </ul>
    </section>
  );
};
