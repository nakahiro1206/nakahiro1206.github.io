import { section, sectionLabel, bodyText } from "../app/styles.css";
import { PanelAUniverse } from "./panel-a-universe";
import { PanelBQuery } from "./panel-b-query";
import { GraphRun } from "./panel-c-animation/graph-run";
import { PanelDResults } from "./panel-d-results";
import { layout, note } from "./styles.css";

export function RetrievalLab() {
  return (
    <section className={section} data-animate="section">
      <p className={sectionLabel}>Retrieval Lab</p>
      <p className={bodyText}>
        A visual sandbox for retrieval. Every point below is synthetic — its color encodes a 3D
        mock feature vector (topic, importance, recency). Build a query, pick an algorithm — naïve
        scan, chunked RAG, or knowledge graph — and run it against the mock dataset to compare how
        each one searches.
      </p>
      <div className={layout}>
        <PanelAUniverse />
        <PanelBQuery />
        <GraphRun />
        <PanelDResults />
      </div>
      <p className={note}>All data points, chunks, and scores on this panel are simulated mock data.</p>
    </section>
  );
}
