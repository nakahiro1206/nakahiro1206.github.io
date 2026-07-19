import { useEffect, useRef } from "react";
import { App } from "@/components/app";
import { Slides } from "@/components/slides";
import { Hobby } from "@/components/hobby";
import {
  PageTransition,
  type PageTransitionHandle,
} from "@/components/page-transition";
import { registerTransitionController, usePageStore } from "@/stores/page-store";

export const Root = () => {
  const slideMode = usePageStore((state) => state.slideMode);
  const activeSlidePath = usePageStore((state) => state.activeSlidePath);
  const activeView = usePageStore((state) => state.activeView);
  const transitionRef = useRef<PageTransitionHandle>(null);

  useEffect(() => {
    registerTransitionController(transitionRef.current);
    return () => registerTransitionController(null);
  }, []);

  if (slideMode && activeSlidePath) {
    return <Slides fileUrl={activeSlidePath} />;
  }

  return (
    <>
      {activeView === "main" ? <App /> : <Hobby />}
      <PageTransition ref={transitionRef} />
    </>
  );
};
