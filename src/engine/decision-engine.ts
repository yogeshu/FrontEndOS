/**
 * Decision engine for the FrontEndOS.
 * Takes scenario state + decision as input and returns updated state + signals.
 */

import { 
  Scenario, 
  ScenarioState, 
  Decision, 
  DecisionPoint, 
  Signal,
  Verdict 
} from './types';
import { aggregateSignalsByMetaSkill } from './signals';

/**
 * Initializes a new scenario state
 */
export function initializeScenarioState(scenario: Scenario): ScenarioState {
  const firstPoint = scenario.decisionPoints[0];
  if (!firstPoint) {
    throw new Error('Scenario must have at least one decision point');
  }

  return {
    scenarioId: scenario.id,
    currentPointId: firstPoint.id,
    decisionsHistory: [],
    accumulatedSignals: [],
    completed: false,
  };
}

/**
 * Processes a decision and returns the updated state
 */
export function processDecision(
  scenario: Scenario,
  state: ScenarioState,
  decisionId: string
): ScenarioState {
  if (state.completed) {
    throw new Error('Cannot process decision on completed scenario');
  }

  // Find the current decision point
  const currentPoint = scenario.decisionPoints.find(
    (point) => point.id === state.currentPointId
  );

  if (!currentPoint) {
    throw new Error(`Decision point ${state.currentPointId} not found`);
  }

  // Find the selected decision
  const selectedDecision = currentPoint.decisions.find(
    (decision) => decision.id === decisionId
  );

  if (!selectedDecision) {
    throw new Error(`Decision ${decisionId} not found in current point`);
  }

  // Accumulate signals from this decision
  const newSignals = [...state.accumulatedSignals, ...selectedDecision.signals];

  // Record this decision in history
  const newHistory = [
    ...state.decisionsHistory,
    { pointId: state.currentPointId, decisionId },
  ];

  // Determine next state
  const nextPointId = selectedDecision.leadsTo;
  const completed = nextPointId === null;

  return {
    ...state,
    currentPointId: nextPointId || state.currentPointId,
    decisionsHistory: newHistory,
    accumulatedSignals: newSignals,
    completed,
  };
}

/**
 * Gets the current decision point from the scenario
 */
export function getCurrentDecisionPoint(
  scenario: Scenario,
  state: ScenarioState
): DecisionPoint | null {
  if (state.completed) {
    return null;
  }

  return scenario.decisionPoints.find(
    (point) => point.id === state.currentPointId
  ) || null;
}

/**
 * Gets a decision from the scenario by IDs
 */
export function getDecision(
  scenario: Scenario,
  pointId: string,
  decisionId: string
): Decision | null {
  const point = scenario.decisionPoints.find((p) => p.id === pointId);
  if (!point) return null;

  return point.decisions.find((d) => d.id === decisionId) || null;
}

/**
 * Generates the final verdict based on accumulated signals
 */
export function generateVerdict(
  scenario: Scenario,
  state: ScenarioState
): Verdict {
  if (!state.completed) {
    throw new Error('Cannot generate verdict for incomplete scenario');
  }

  return scenario.verdictLogic(state.accumulatedSignals);
}

/**
 * Default verdict logic based on signal aggregation
 */
export function defaultVerdictLogic(signals: Signal[]): Verdict {
  const summary = aggregateSignalsByMetaSkill(signals);
  
  // Calculate overall score
  const totalScore = Object.values(summary).reduce((sum, val) => sum + val, 0);
  const avgScore = totalScore / Object.keys(summary).length;

  // Determine outcome based on score
  let outcome: Verdict['outcome'];
  if (avgScore >= 1.5) {
    outcome = 'strong-hire';
  } else if (avgScore >= 0.8) {
    outcome = 'hire';
  } else if (avgScore >= 0.3) {
    outcome = 'lean-hire';
  } else if (avgScore >= -0.5) {
    outcome = 'lean-no-hire';
  } else {
    outcome = 'no-hire';
  }

  // Identify strengths (positive meta-skills)
  const strengths: string[] = [];
  const concerns: string[] = [];

  Object.entries(summary).forEach(([skill, score]) => {
    const skillName = skill.replace(/-/g, ' ');
    if (score > 0.5) {
      strengths.push(`Strong ${skillName}`);
    } else if (score < -0.5) {
      concerns.push(`Weak ${skillName}`);
    }
  });

  // Generate reasoning
  let reasoning = '';
  if (outcome === 'strong-hire' || outcome === 'hire') {
    reasoning = 'Demonstrated strong judgment and decision-making across multiple dimensions. ';
    reasoning += strengths.length > 0 
      ? `Particularly strong in: ${strengths.join(', ')}. ` 
      : '';
    if (concerns.length > 0) {
      reasoning += `Some areas for growth in: ${concerns.join(', ')}.`;
    }
  } else if (outcome === 'lean-hire') {
    reasoning = 'Showed reasonable judgment but with some gaps. ';
    if (strengths.length > 0) {
      reasoning += `Strengths in: ${strengths.join(', ')}. `;
    }
    reasoning += concerns.length > 0
      ? `Needs development in: ${concerns.join(', ')}.`
      : '';
  } else {
    reasoning = 'Significant concerns about judgment and decision-making. ';
    reasoning += concerns.length > 0
      ? `Key areas of concern: ${concerns.join(', ')}.`
      : '';
  }

  return {
    outcome,
    reasoning,
    strengths,
    concerns,
    signalSummary: summary,
  };
}
