import { create } from "zustand";

interface GameState {
  running: boolean;
  setRunning: (val: boolean) => void;
}

export const useGameStore = create<GameState>((set) => ({
  running: false,
  setRunning: (val) => set({ running: val })
}));



