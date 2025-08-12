import {create} from "zustand";

export const useThemeStore = create(set => ({
  theme: localStorage.getItem("rivelle-theme") || "coffee",
  setTheme: theme => {
    localStorage.setItem("rivelle-theme", theme);
    set({theme});
  },
}));
