import { CandidateResponse, DecisionTrail, Signal, TrailNode, TrailSummary } from '@/types';
import { scenarios } from './scenarios';

export function buildDecisionTrail(
  sessionId: string,
  responses: CandidateResponse[]
): DecisionTrail {
  const path: TrailNode[] = [];
  const allSignals: Signal[] = [];

  for (const response of responses) {
    const scenario = scenarios.find(s => s.id === response.scenarioId);
    if (!scenario) {
      console.warn(`Scenario not found for response: ${response.scenarioId}`);
      continue;
    }

    const decision = scenario.decisions.find(d => d.id === response.decisionId);
    if (!decision) {
      console.warn(`Decision not found for response: ${response.decisionId}`);
      continue;
    }

    const option = decision.options.find(o => o.id === response.selectedOptionId);
    if (!option) {
      console.warn(`Option not found for response: ${response.selectedOptionId}`);
      continue;
    }

    path.push({
      scenarioId: scenario.id,
      scenarioTitle: scenario.title,
      decisionId: decision.id,
      question: decision.question,
      selectedOption: option.text,
      consequences: option.consequences,
      signals: option.signals,
      rationale: response.rationale,
      timestamp: response.timestamp
    });

    allSignals.push(...option.signals);
  }

  const summary = generateTrailSummary(allSignals, path);

  return {
    sessionId,
    path,
    summary
  };
}

function generateTrailSummary(signals: Signal[], path: TrailNode[]): TrailSummary {
  const strongPositiveSignals = signals.filter(
    s => s.type === 'positive' && s.strength === 'strong'
  ).length;

  const strongNegativeSignals = signals.filter(
    s => s.type === 'negative' && s.strength === 'strong'
  ).length;

  // Count signals by category
  const categories: Record<string, number> = {};
  signals.forEach(signal => {
    categories[signal.category] = (categories[signal.category] || 0) + 1;
  });

  // Identify strengths (categories with strong positive signals)
  const strengths: string[] = [];
  const strengthCategories = new Set<string>();
  
  signals
    .filter(s => s.type === 'positive' && s.strength === 'strong')
    .forEach(s => {
      if (!strengthCategories.has(s.category)) {
        strengthCategories.add(s.category);
        strengths.push(`${s.category}: ${s.description}`);
      }
    });

  // Identify areas for improvement (categories with negative signals)
  const areasForImprovement: string[] = [];
  const improvementCategories = new Set<string>();
  
  signals
    .filter(s => s.type === 'negative' && (s.strength === 'strong' || s.strength === 'moderate'))
    .forEach(s => {
      if (!improvementCategories.has(s.category)) {
        improvementCategories.add(s.category);
        areasForImprovement.push(`${s.category}: ${s.description}`);
      }
    });

  return {
    totalDecisions: path.length,
    strongPositiveSignals,
    strongNegativeSignals,
    categories,
    strengths,
    areasForImprovement
  };
}

export function getInterviewerInsights(trail: DecisionTrail): string[] {
  const insights: string[] = [];
  const { summary } = trail;

  // Overall assessment
  if (summary.strongPositiveSignals > summary.strongNegativeSignals * 2) {
    insights.push('✅ Candidate demonstrates strong technical judgment overall');
  } else if (summary.strongNegativeSignals > summary.strongPositiveSignals) {
    insights.push('⚠️ Candidate shows some gaps in technical decision-making');
  } else {
    insights.push('ℹ️ Candidate shows mixed technical judgment - areas of strength and growth');
  }

  // Category-specific insights
  const sortedCategories = Object.entries(summary.categories)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  if (sortedCategories.length > 0) {
    insights.push(
      `📊 Most relevant areas: ${sortedCategories.map(([cat]) => cat).join(', ')}`
    );
  }

  // Strengths
  if (summary.strengths.length > 0) {
    insights.push(`💪 Key Strengths:`);
    summary.strengths.slice(0, 3).forEach(strength => {
      insights.push(`   • ${strength}`);
    });
  }

  // Areas for improvement
  if (summary.areasForImprovement.length > 0) {
    insights.push(`📈 Growth Areas:`);
    summary.areasForImprovement.slice(0, 3).forEach(area => {
      insights.push(`   • ${area}`);
    });
  }

  // Decision pattern analysis
  const hasRationales = trail.path.filter(node => node.rationale).length;
  const rationalePercentage = (hasRationales / trail.path.length) * 100;
  
  if (rationalePercentage >= 80) {
    insights.push('💭 Excellent: Candidate consistently explains their reasoning');
  } else if (rationalePercentage >= 50) {
    insights.push('💭 Good: Candidate often explains their reasoning');
  } else if (rationalePercentage > 0) {
    insights.push('💭 Limited: Candidate occasionally explains reasoning - probe deeper in interview');
  }

  return insights;
}

export function formatTimeSpent(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
}
