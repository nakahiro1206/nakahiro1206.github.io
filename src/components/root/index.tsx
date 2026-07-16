import { App } from "@/components/app";
import { Slides } from "@/components/slides";
import { usePageStore } from "@/stores/page-store";

export const Root = () => {
  const slideMode = usePageStore((state) => state.slideMode);
  const activeSlidePath = usePageStore((state) => state.activeSlidePath);

  if (slideMode && activeSlidePath) {
    return <Slides fileUrl={activeSlidePath} />;
  }

  return <App />;
};
