/**
 * Core domain types for the Frontend Interview OS
 */

export interface Scenario {
  id: string;
  title: string;
  description: string;
  context: string;
  category: ScenarioCategory;
  difficulty: 'junior' | 'mid' | 'senior';
  timeEstimate: number; // in minutes
  decisions: Decision[];
}

export type ScenarioCategory = 
  | 'performance'
  | 'accessibility'
  | 'architecture'
  | 'state-management'
  | 'styling'
  | 'testing'
  | 'security'
  | 'ux';

export interface Decision {
  id: string;
  question: string;
  description: string;
  options: DecisionOption[];
  rationale?: string;
}

export interface DecisionOption {
  id: string;
  text: string;
  consequences: Consequence[];
  signals: Signal[];
}

export interface Consequence {
  type: ConsequenceType;
  severity: 'low' | 'medium' | 'high';
  description: string;
  impact: string;
  tradeoffs: string[];
}

export type ConsequenceType = 
  | 'performance'
  | 'maintainability'
  | 'scalability'
  | 'user-experience'
  | 'developer-experience'
  | 'accessibility'
  | 'security'
  | 'cost';

export interface Signal {
  type: SignalType;
  strength: 'weak' | 'moderate' | 'strong';
  description: string;
  category: string;
}

export type SignalType = 
  | 'positive'
  | 'negative'
  | 'neutral';

export interface CandidateResponse {
  scenarioId: string;
  decisionId: string;
  selectedOptionId: string;
  rationale?: string;
  timestamp: number;
  timeSpent: number; // in seconds
}

export interface InterviewSession {
  id: string;
  candidateName?: string;
  startedAt: number;
  completedAt?: number;
  scenarios: string[];
  responses: CandidateResponse[];
  overallSignals: Signal[];
}

export interface DecisionTrail {
  sessionId: string;
  path: TrailNode[];
  summary: TrailSummary;
}

export interface TrailNode {
  scenarioId: string;
  scenarioTitle: string;
  decisionId: string;
  question: string;
  selectedOption: string;
  consequences: Consequence[];
  signals: Signal[];
  rationale?: string;
  timestamp: number;
}

export interface TrailSummary {
  totalDecisions: number;
  strongPositiveSignals: number;
  strongNegativeSignals: number;
  categories: Record<string, number>;
  strengths: string[];
  areasForImprovement: string[];
}
