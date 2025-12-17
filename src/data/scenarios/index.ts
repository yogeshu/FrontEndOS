/**
 * Central registry of all scenarios
 */

import { Scenario } from '@/engine/types';
import { reactPerformanceVsDxScenario } from './react-performance-vs-dx';

export const scenarios: Scenario[] = [
  reactPerformanceVsDxScenario,
];

export function getScenarioById(id: string): Scenario | undefined {
  return scenarios.find(scenario => scenario.id === id);
}

export function getAllScenarios(): Scenario[] {
  return scenarios;
}
