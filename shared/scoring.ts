// Types for strategy score system
export type MetricKey = 'GC' | 'EC' | 'NS' | 'RO' | 'LV' | 'RH';

export interface Metrics {
  GC?: number; // Goal Completion (0-100)
  EC?: number; // Execution Consistency (0-100)
  peers?: number; // Network peer count
  RO?: number; // Research Output (0-100)
  LV?: number; // Learning Velocity (0-100)
  RH?: number; // Risk/Health (0-100, inverted)
}

export interface Weights {
  GC?: number;
  EC?: number;
  NS?: number;
  RO?: number;
  LV?: number;
  RH?: number;
}

export type PresetType = 'balanced' | 'job-focused' | 'research-focused' | 'founder-focused';

export interface PresetConfig {
  name: string;
  weights: Weights;
  description: string;
}

export interface StrategyScoreResult {
  score: number;
  breakdown: Record<MetricKey, { metric: number; weight: number; contribution: number }>;
  totalWeight: number;
  timestamp: string;
}

export interface StrategyScoreState {
  weights: Weights;
  preset: PresetType;
  metrics: Metrics;
  history: StrategyScoreResult[];
  emaAlpha: number; // Exponential moving average smoothing factor (0.25-0.35)

  // Actions
  setWeights: (weights: Weights) => void;
  setPreset: (preset: PresetType) => void;
  updateMetrics: (metrics: Metrics) => void;
  addHistory: (result: StrategyScoreResult) => void;
  clearHistory: () => void;
}