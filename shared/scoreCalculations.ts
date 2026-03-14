import { Metrics, Weights, StrategyScoreResult, MetricKey } from './scoring';

/**
 * Compute Network Strength using logarithmic mapping
 * Maps peers to a 0-100 scale with diminishing returns
 */
export function computeNetworkStrength(peers: number): number {
  if (!peers || peers <= 0) return 0;
  
  const nsRaw = Math.log10(peers + 1);
  const nsMax = Math.log10(500000 + 1); // Max reference point
  const ns = (nsRaw / nsMax) * 100;
  
  return Math.min(100, Math.max(0, ns));
}

/**
 * Normalize any metric to 0-100 range
 */
export function normalizeMetric(value: number, min = 0, max = 100): number {
  return Math.min(100, Math.max(0, value));
}

/**
 * Compute Strategy Score as weighted average of normalized metrics
 * Automatically handles missing metrics by renormalizing weights
 */
export function computeStrategyScore(
  metrics: Metrics,
  weights: Weights
): StrategyScoreResult {
  const breakdown: Record<string, { metric: number; weight: number; contribution: number }> = {};
  
  interface MetricEntry {
    key: MetricKey;
    value: number;
    weight: number;
  }
  
  const available: MetricEntry[] = [];

  // Process each metric
  if (metrics.GC != null && weights.GC) {
    const normalized = normalizeMetric(metrics.GC);
    available.push({ key: 'GC', value: normalized, weight: weights.GC });
  }

  if (metrics.EC != null && weights.EC) {
    const normalized = normalizeMetric(metrics.EC);
    available.push({ key: 'EC', value: normalized, weight: weights.EC });
  }

  if (metrics.peers != null && weights.NS) {
    const ns = computeNetworkStrength(metrics.peers);
    available.push({ key: 'NS', value: ns, weight: weights.NS });
  }

  if (metrics.RO != null && weights.RO) {
    const normalized = normalizeMetric(metrics.RO);
    available.push({ key: 'RO', value: normalized, weight: weights.RO });
  }

  if (metrics.LV != null && weights.LV) {
    const normalized = normalizeMetric(metrics.LV);
    available.push({ key: 'LV', value: normalized, weight: weights.LV });
  }

  if (metrics.RH != null && weights.RH) {
    const normalized = normalizeMetric(metrics.RH);
    available.push({ key: 'RH', value: normalized, weight: weights.RH });
  }

  // Calculate total weight (for renormalization if metrics are missing)
  const totalWeight = available.reduce((sum, item) => sum + item.weight, 0) || 1;

  // Calculate weighted sum
  let numerator = 0;
  available.forEach((item) => {
    const contribution = (item.value * item.weight) / totalWeight;
    numerator += contribution;
    breakdown[item.key] = {
      metric: item.value,
      weight: item.weight,
      contribution,
    };
  });

  // Final score (0-100)
  const rawScore = numerator;
  const finalScore = Math.round(rawScore * 100) / 100;

  return {
    score: finalScore,
    breakdown: breakdown as Record<MetricKey, any>,
    totalWeight,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Apply Exponential Moving Average for smoothing
 */
export function computeEMA(current: number, previous: number, alpha: number): number {
  return alpha * current + (1 - alpha) * previous;
}

/**
 * Calculate daily score for a goal with miss penalty
 * If any task is missed, day score becomes 0
 */
export function calculateDayScore(
  tasksCompleted: number,
  totalTasks: number,
  applyMissPenalty: boolean = true
): number {
  if (totalTasks === 0) return 0;

  const completionRate = tasksCompleted / totalTasks;
  const dayScore = completionRate * 100;

  // Apply miss penalty: if any task is missed (completionRate < 1), score is 0
  if (applyMissPenalty && completionRate < 1) {
    return 0;
  }

  return Math.min(100, dayScore);
}

/**
 * Calculate goal progress with miss-based penalty
 */
export function calculateGoalProgress(
  dayScores: number[],
  applyMissPenalty: boolean = true
): number {
  if (dayScores.length === 0) return 0;
  
  const sum = dayScores.reduce((acc, score) => acc + score, 0);
  return Math.round((sum / dayScores.length) * 100);
}