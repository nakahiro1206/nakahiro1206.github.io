import { create } from "zustand";
import type { PageTransitionHandle } from "@/components/page-transition";
import { lockScroll, unlockScroll } from "@/utils/scroll-lock";
import { waitForNextPaint } from "@/utils/wait-for-next-paint";

export type AppView = "main" | "hobby";
export type TransitionPhase = "idle" | "covering" | "switching" | "revealing";

let transitionController: PageTransitionHandle | null = null;

export const registerTransitionController = (
  controller: PageTransitionHandle | null
) => {
  transitionController = controller;
};

type FocusTarget = { current: HTMLElement | null };

const focusTargets: Record<AppView, FocusTarget> = {
  main: { current: null },
  hobby: { current: null },
};

export const registerFocusTarget = (view: AppView, el: HTMLElement | null) => {
  focusTargets[view].current = el;
};

const savedMainScroll = { current: 0 };

interface PageState {
  slideMode: boolean;
  activeSlidePath: string | null;
  showSlides: (path: string) => void;
  hideSlides: () => void;

  activeView: AppView;
  transitionPhase: TransitionPhase;
  navigateToHobby: () => Promise<void>;
  navigateToMain: () => Promise<void>;
}

export const usePageStore = create<PageState>((set, get) => ({
  slideMode: false,
  activeSlidePath: null,
  showSlides: (path) => set({ slideMode: true, activeSlidePath: path }),
  hideSlides: () => set({ slideMode: false, activeSlidePath: null }),

  activeView: "main",
  transitionPhase: "idle",

  navigateToHobby: async () => {
    if (get().transitionPhase !== "idle" || get().activeView !== "main") return;

    savedMainScroll.current = window.scrollY;

    try {
      set({ transitionPhase: "covering" });
      lockScroll();
      await transitionController?.cover();

      set({ transitionPhase: "switching", activeView: "hobby" });
      await waitForNextPaint();
      window.scrollTo({ top: 0, behavior: "instant" });

      set({ transitionPhase: "revealing" });
      await transitionController?.reveal();
      focusTargets.hobby.current?.focus({ preventScroll: true });
    } finally {
      unlockScroll();
      set({ transitionPhase: "idle" });
    }
  },

  navigateToMain: async () => {
    if (get().transitionPhase !== "idle" || get().activeView !== "hobby") return;

    try {
      set({ transitionPhase: "covering" });
      lockScroll();
      await transitionController?.cover();

      set({ transitionPhase: "switching", activeView: "main" });
      await waitForNextPaint();
      window.scrollTo({ top: savedMainScroll.current, behavior: "instant" });

      set({ transitionPhase: "revealing" });
      await transitionController?.reveal();
      focusTargets.main.current?.focus({ preventScroll: true });
    } finally {
      unlockScroll();
      set({ transitionPhase: "idle" });
    }
  },
}));
