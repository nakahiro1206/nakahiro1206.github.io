import { PDFRenderer } from "@/components/pdf";
import { usePageStore } from "@/stores/page-store";
import { page, backLink } from "./styles.css";

export const Slides = ({ fileUrl }: { fileUrl: string }) => {
  const hideSlides = usePageStore((state) => state.hideSlides);

  return (
    <main className={page}>
      <button className={backLink} onClick={hideSlides}>← Back</button>
      <PDFRenderer fileUrl={fileUrl} />
    </main>
  );
};
