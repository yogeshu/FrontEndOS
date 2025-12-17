/**
 * Core types for the FrontEndOS decision engine.
 * These types define the structure of scenarios, decisions, signals, and state.
 */

/**
 * MetaSkill represents the high-level skills being evaluated
 */
export type MetaSkill = 
  | 'ownership'
  | 'prioritization'
  | 'risk-awareness'
  | 'technical-depth'
  | 'communication'
  | 'product-thinking'
  | 'collaboration';

/**
 * Signal represents what an interviewer infers from a decision
 */
export interface Signal {
  id: string;
  name: string;
  description: string;
  metaSkill: MetaSkill;
  valence: 'positive' | 'negative' | 'neutral';
  weight: number;
}

/**
 * Consequence represents the outcome of a decision
 */
export interface Consequence {
  id: string;
  description: string;
  impact: 'immediate' | 'short-term' | 'long-term';
}

/**
 * Decision represents a choice available at a decision point
 */
export interface Decision {
  id: string;
  text: string;
  context?: string;
  consequences: Consequence[];
  signals: Signal[];
  leadsTo: string | null; // next decision point ID or null for end
}

/**
 * DecisionPoint represents a moment requiring a choice
 */
export interface DecisionPoint {
  id: string;
  brief: string;
  context: string;
  pressure?: string; // time/stakeholder/technical pressure
  decisions: Decision[];
}

/**
 * Verdict represents the final evaluation outcome
 */
export interface Verdict {
  outcome: 'strong-hire' | 'hire' | 'lean-hire' | 'lean-no-hire' | 'no-hire';
  reasoning: string;
  strengths: string[];
  concerns: string[];
  signalSummary: Record<MetaSkill, number>;
}

/**
 * Scenario represents a complete interview scenario
 */
export interface Scenario {
  id: string;
  title: string;
  domain: string;
  introBrief: string;
  stakeholders: string[];
  constraints: string[];
  decisionPoints: DecisionPoint[];
  verdictLogic: (signals: Signal[]) => Verdict;
}

/**
 * ScenarioState tracks the current state of a scenario playthrough
 */
export interface ScenarioState {
  scenarioId: string;
  currentPointId: string;
  decisionsHistory: { pointId: string; decisionId: string }[];
  accumulatedSignals: Signal[];
  completed: boolean;
}
