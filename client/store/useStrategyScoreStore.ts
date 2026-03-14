import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  StrategyScoreState,
  Weights,
  PresetType,
  PresetConfig,
  Metrics,
  StrategyScoreResult,
} from '@shared/scoring';

// Preset configurations
const PRESETS: Record<PresetType, PresetConfig> = {
  'balanced': {
    name: 'Balanced Research-Founder',
    weights: {
      GC: 0.50,
      EC: 0.15,
      NS: 0.15,
      RO: 0.10,
      LV: 0.10,
    },
    description: 'Even focus across all metrics',
  },
  'job-focused': {
    name: 'Job-Focused',
    weights: {
      GC: 0.65,
      EC: 0.20,
      NS: 0.10,
      RO: 0.03,
      LV: 0.02,
    },
    description: 'Prioritize goal completion and consistency',
  },
  'research-focused': {
    name: 'Research-Focused',
    weights: {
      GC: 0.25,
      EC: 0.15,
      NS: 0.15,
      RO: 0.35,
      LV: 0.10,
    },
    description: 'Maximize research output and learning',
  },
  'founder-focused': {
    name: 'Founder-Focused',
    weights: {
      GC: 0.35,
      EC: 0.15,
      NS: 0.25,
      LV: 0.15,
      RO: 0.10,
    },
    description: 'Build network and achieve goals fast',
  },
};

export const useStrategyScoreStore = create<StrategyScoreState>()(
  persist(
    (set, get) => ({
      weights: PRESETS['balanced'].weights,
      preset: 'balanced',
      metrics: {},
      history: [],
      emaAlpha: 0.3,

      setWeights: (weights: Weights) => {
        set((state) => ({
          weights: { ...state.weights, ...weights },
          preset: 'balanced', // Reset to balanced when manually setting weights
        }));
      },

      setPreset: (preset: PresetType) => {
        const presetConfig = PRESETS[preset];
        set({
          preset,
          weights: { ...presetConfig.weights },
        });
      },

      updateMetrics: (metrics: Metrics) => {
        set((state) => ({
          metrics: { ...state.metrics, ...metrics },
        }));
      },

      addHistory: (result: StrategyScoreResult) => {
        set((state) => ({
          history: [...state.history, result].slice(-90), // Keep last 90 days
        }));
      },

      clearHistory: () => {
        set({ history: [] });
      },
    }),
    {
      name: 'strategy-score-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export const PRESET_LIST = Object.entries(PRESETS).map(([key, config]) => ({
  id: key as PresetType,
  ...config,
}));