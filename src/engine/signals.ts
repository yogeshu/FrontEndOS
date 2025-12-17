/**
 * Signal definitions and taxonomy for the FrontEndOS decision engine.
 * Signals represent what an interviewer infers from candidate decisions.
 */

import { Signal, MetaSkill } from './types';

/**
 * Creates a signal with the given parameters
 */
export function createSignal(
  id: string,
  name: string,
  description: string,
  metaSkill: MetaSkill,
  valence: 'positive' | 'negative' | 'neutral',
  weight: number = 1
): Signal {
  return {
    id,
    name,
    description,
    metaSkill,
    valence,
    weight,
  };
}

/**
 * Pre-defined signals for common patterns
 */
export const SIGNALS = {
  // Ownership signals
  TAKES_RESPONSIBILITY: createSignal(
    'takes-responsibility',
    'Takes Responsibility',
    'Owns outcomes and takes accountability for decisions',
    'ownership',
    'positive',
    2
  ),
  DELEGATES_OWNERSHIP: createSignal(
    'delegates-ownership',
    'Delegates Ownership',
    'Avoids responsibility or defers critical decisions unnecessarily',
    'ownership',
    'negative',
    2
  ),
  DRIVES_INITIATIVE: createSignal(
    'drives-initiative',
    'Drives Initiative',
    'Proactively identifies and addresses problems',
    'ownership',
    'positive',
    1.5
  ),

  // Prioritization signals
  PRIORITIZES_IMPACT: createSignal(
    'prioritizes-impact',
    'Prioritizes Impact',
    'Focuses on high-impact work aligned with business goals',
    'prioritization',
    'positive',
    2
  ),
  OPTIMIZES_PREMATURELY: createSignal(
    'optimizes-prematurely',
    'Optimizes Prematurely',
    'Focuses on optimization before validating necessity',
    'prioritization',
    'negative',
    1.5
  ),
  UNDERSTANDS_TRADEOFFS: createSignal(
    'understands-tradeoffs',
    'Understands Tradeoffs',
    'Explicitly considers and articulates tradeoffs in decisions',
    'prioritization',
    'positive',
    2
  ),
  IGNORES_CONSTRAINTS: createSignal(
    'ignores-constraints',
    'Ignores Constraints',
    'Makes decisions without considering real constraints',
    'prioritization',
    'negative',
    2
  ),

  // Risk awareness signals
  IDENTIFIES_RISKS: createSignal(
    'identifies-risks',
    'Identifies Risks',
    'Proactively identifies potential risks and failure modes',
    'risk-awareness',
    'positive',
    2
  ),
  MISSES_RISKS: createSignal(
    'misses-risks',
    'Misses Risks',
    'Overlooks significant risks or failure scenarios',
    'risk-awareness',
    'negative',
    2
  ),
  BALANCES_RISK: createSignal(
    'balances-risk',
    'Balances Risk',
    'Takes calculated risks appropriate to the situation',
    'risk-awareness',
    'positive',
    1.5
  ),
  RISK_AVERSE: createSignal(
    'risk-averse',
    'Risk Averse',
    'Avoids reasonable risks, leading to missed opportunities',
    'risk-awareness',
    'negative',
    1
  ),

  // Technical depth signals
  TECHNICAL_RIGOR: createSignal(
    'technical-rigor',
    'Technical Rigor',
    'Applies appropriate technical depth and diligence',
    'technical-depth',
    'positive',
    2
  ),
  SHALLOW_SOLUTION: createSignal(
    'shallow-solution',
    'Shallow Solution',
    'Proposes solutions without sufficient technical consideration',
    'technical-depth',
    'negative',
    1.5
  ),
  UNDERSTANDS_FUNDAMENTALS: createSignal(
    'understands-fundamentals',
    'Understands Fundamentals',
    'Demonstrates solid understanding of underlying technologies',
    'technical-depth',
    'positive',
    2
  ),
  CARGO_CULT: createSignal(
    'cargo-cult',
    'Cargo Cult',
    'Applies patterns or tools without understanding why',
    'technical-depth',
    'negative',
    2
  ),

  // Communication signals
  COMMUNICATES_CLEARLY: createSignal(
    'communicates-clearly',
    'Communicates Clearly',
    'Articulates reasoning and decisions effectively',
    'communication',
    'positive',
    1.5
  ),
  UNCLEAR_REASONING: createSignal(
    'unclear-reasoning',
    'Unclear Reasoning',
    'Fails to clearly explain thinking or rationale',
    'communication',
    'negative',
    1
  ),
  ADAPTS_MESSAGE: createSignal(
    'adapts-message',
    'Adapts Message',
    'Adjusts communication style for different audiences',
    'communication',
    'positive',
    1.5
  ),

  // Product thinking signals
  USER_FOCUSED: createSignal(
    'user-focused',
    'User Focused',
    'Keeps user needs and experience central to decisions',
    'product-thinking',
    'positive',
    2
  ),
  TECH_FOR_TECH_SAKE: createSignal(
    'tech-for-tech-sake',
    'Tech for Tech Sake',
    'Prioritizes technical preferences over user/business value',
    'product-thinking',
    'negative',
    2
  ),
  BUSINESS_AWARE: createSignal(
    'business-aware',
    'Business Aware',
    'Considers business context and constraints in decisions',
    'product-thinking',
    'positive',
    1.5
  ),

  // Collaboration signals
  SEEKS_INPUT: createSignal(
    'seeks-input',
    'Seeks Input',
    'Actively solicits feedback and input from stakeholders',
    'collaboration',
    'positive',
    1.5
  ),
  LONE_WOLF: createSignal(
    'lone-wolf',
    'Lone Wolf',
    'Makes decisions in isolation without seeking collaboration',
    'collaboration',
    'negative',
    1.5
  ),
  BUILDS_CONSENSUS: createSignal(
    'builds-consensus',
    'Builds Consensus',
    'Works to align stakeholders and build shared understanding',
    'collaboration',
    'positive',
    1.5
  ),
};

/**
 * Aggregates signals by meta-skill
 */
export function aggregateSignalsByMetaSkill(signals: Signal[]): Record<MetaSkill, number> {
  const aggregated: Record<MetaSkill, number> = {
    ownership: 0,
    prioritization: 0,
    'risk-awareness': 0,
    'technical-depth': 0,
    communication: 0,
    'product-thinking': 0,
    collaboration: 0,
  };

  signals.forEach((signal) => {
    const value = signal.valence === 'positive' ? signal.weight : -signal.weight;
    aggregated[signal.metaSkill] += value;
  });

  return aggregated;
}
