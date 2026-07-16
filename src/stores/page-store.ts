import { create } from "zustand";

interface PageState {
  slideMode: boolean;
  activeSlidePath: string | null;
  showSlides: (path: string) => void;
  hideSlides: () => void;
}

export const usePageStore = create<PageState>((set) => ({
  slideMode: false,
  activeSlidePath: null,
  showSlides: (path) => set({ slideMode: true, activeSlidePath: path }),
  hideSlides: () => set({ slideMode: false, activeSlidePath: null }),
}));
