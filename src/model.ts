import type { Rating } from "./types";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type GameState = {
  step: number;
  ratings: Rating[];
  // actions
  nextStep: () => void;
  prevStep: () => void;
  setRatings: (ratings: Rating[]) => void;
  updateRating: (name: string, delta: number) => void;
  reset: () => void;
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      step: 0,
      ratings: [],
      prevStep: () => set({ step: get().step - 1 }),
      nextStep: () => set({ step: get().step + 1 }),
      setRatings: (ratings) => set({ ratings }),
      updateRating: (name, delta) => {
        const current = get().ratings;
        const idx = current.findIndex((r) => r.name === name);
        if (idx === -1) {
          set({ ratings: [...current, { name, score: delta }] });
        } else {
          const next = [...current];
          next[idx] = { ...next[idx], score: next[idx].score + delta };
          set({ ratings: next });
        }
      },
      reset: () => set({ step: 0, ratings: [] }),
    }),
    {
      name: "game-store",
      storage: createJSONStorage(() => localStorage),
      // Only persist the data fields; actions are excluded automatically
      partialize: (state) => ({ step: state.step, ratings: state.ratings }),
      version: 1,
    }
  )
);

export const selectRatings = (s: GameState) => s.ratings;
export const next = () => useGameStore.getState().nextStep();
export const prev = () => useGameStore.getState().prevStep();
export const updateRating = (name: string, delta: number) =>
  useGameStore.getState().updateRating(name, delta);
export const reset = () => useGameStore.getState().reset();
