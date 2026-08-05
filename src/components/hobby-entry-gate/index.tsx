import { section, sectionLabel, bodyText } from "@/components/app/styles.css";
import { gate, enterButton } from "./styles.css";

interface HobbyEntryGateProps {
  onEnter: () => void;
  disabled?: boolean;
}

export const HobbyEntryGate = ({ onEnter, disabled }: HobbyEntryGateProps) => {
  return (
    <section className={`${section} ${gate}`} data-animate="section" aria-label="Enter personal archive">
      <p className={sectionLabel}>Personal Archive</p>
      <p className={bodyText}>
        A private collection of projects, interests, and experiments.
      </p>
      <button type="button" className={enterButton} onClick={onEnter} disabled={disabled}>
        Enter archive
      </button>
    </section>
  );
};
