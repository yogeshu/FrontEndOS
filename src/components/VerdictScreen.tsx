'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { Verdict, ScenarioState, Scenario } from '@/engine/types';
import { getDecision } from '@/engine/decision-engine';
import { getScenarioById } from '@/data/scenarios';

interface VerdictScreenProps {
  state: ScenarioState;
  scenario: Omit<Scenario, 'verdictLogic'>;
}

export default function VerdictScreen({ state, scenario }: VerdictScreenProps) {
  // Get the full scenario with verdict logic
  const fullScenario = useMemo(() => {
    return getScenarioById(state.scenarioId);
  }, [state.scenarioId]);

  // Generate verdict using the full scenario's verdict logic
  const verdict = useMemo(() => {
    if (!fullScenario) {
      throw new Error('Scenario not found');
    }
    return fullScenario.verdictLogic(state.accumulatedSignals);
  }, [fullScenario, state.accumulatedSignals]);

  const outcomeConfig = {
    'strong-hire': {
      color: 'text-green-400',
      bg: 'bg-green-900/20',
      border: 'border-green-700',
      label: 'Strong Hire',
    },
    'hire': {
      color: 'text-green-300',
      bg: 'bg-green-900/10',
      border: 'border-green-600',
      label: 'Hire',
    },
    'lean-hire': {
      color: 'text-yellow-400',
      bg: 'bg-yellow-900/20',
      border: 'border-yellow-700',
      label: 'Lean Hire',
    },
    'lean-no-hire': {
      color: 'text-orange-400',
      bg: 'bg-orange-900/20',
      border: 'border-orange-700',
      label: 'Lean No Hire',
    },
    'no-hire': {
      color: 'text-red-400',
      bg: 'bg-red-900/20',
      border: 'border-red-700',
      label: 'No Hire',
    },
  };

  const config = outcomeConfig[verdict.outcome];

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Scenario Complete</h1>
        <p className="text-[var(--muted-foreground)]">{scenario.title}</p>
      </div>

      {/* Verdict Card */}
      <div className={`${config.bg} border ${config.border} rounded-lg p-8 mb-8`}>
        <div className="text-center mb-6">
          <p className="text-sm text-[var(--muted-foreground)] mb-2">
            Interview Verdict
          </p>
          <h2 className={`text-4xl font-bold ${config.color}`}>
            {config.label}
          </h2>
        </div>

        <div className="border-t border-[var(--border)] pt-6">
          <p className="text-lg leading-relaxed text-[var(--foreground)] mb-6">
            {verdict.reasoning}
          </p>
        </div>
      </div>

      {/* Strengths and Concerns */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Strengths */}
        {verdict.strengths.length > 0 && (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 text-green-400">
              ✓ Strengths Observed
            </h3>
            <ul className="space-y-2">
              {verdict.strengths.map((strength, idx) => (
                <li key={idx} className="text-sm text-[var(--muted-foreground)]">
                  • {strength}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Concerns */}
        {verdict.concerns.length > 0 && (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 text-orange-400">
              ⚠ Areas of Concern
            </h3>
            <ul className="space-y-2">
              {verdict.concerns.map((concern, idx) => (
                <li key={idx} className="text-sm text-[var(--muted-foreground)]">
                  • {concern}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Signal Summary */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Signal Summary by Meta-Skill</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(verdict.signalSummary).map(([skill, score]) => {
            const skillName = skill.replace(/-/g, ' ');
            const isPositive = score > 0;
            const isNegative = score < 0;

            return (
              <div
                key={skill}
                className="bg-[var(--secondary)] rounded-lg p-4 text-center"
              >
                <p className="text-xs text-[var(--muted-foreground)] mb-2 capitalize">
                  {skillName}
                </p>
                <p
                  className={`text-2xl font-bold ${
                    isPositive
                      ? 'text-green-400'
                      : isNegative
                      ? 'text-red-400'
                      : 'text-gray-400'
                  }`}
                >
                  {score > 0 ? '+' : ''}
                  {score.toFixed(1)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Decision Path */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Your Decision Path</h3>
        <div className="space-y-4">
          {state.decisionsHistory.map((history, idx) => {
            if (!fullScenario) return null;
            
            const decision = getDecision(fullScenario, history.pointId, history.decisionId);
            const point = fullScenario.decisionPoints.find(p => p.id === history.pointId);
            
            if (!decision || !point) return null;

            return (
              <div key={idx} className="bg-[var(--secondary)] rounded-lg p-4">
                <p className="text-xs text-[var(--muted-foreground)] mb-2">
                  Decision {idx + 1}: {point.brief}
                </p>
                <p className="text-sm font-medium text-[var(--foreground)]">
                  → {decision.text}
                </p>
                {decision.signals.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {decision.signals.map((signal, sidx) => (
                      <span
                        key={sidx}
                        className={`text-xs px-2 py-1 rounded ${
                          signal.valence === 'positive'
                            ? 'bg-green-900/30 text-green-400'
                            : signal.valence === 'negative'
                            ? 'bg-red-900/30 text-red-400'
                            : 'bg-gray-800/30 text-gray-400'
                        }`}
                      >
                        {signal.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 justify-center">
        <Link
          href={`/scenario/${scenario.id}`}
          className="bg-[var(--primary)] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Try Again
        </Link>
        <Link
          href="/"
          className="bg-[var(--secondary)] text-[var(--foreground)] px-6 py-3 rounded-lg font-semibold hover:bg-[var(--accent)] transition-colors border border-[var(--border)]"
        >
          Back to Scenarios
        </Link>
      </div>

      {/* Footer Note */}
      <div className="mt-12 pt-8 border-t border-[var(--border)]">
        <p className="text-sm text-[var(--muted-foreground)] text-center italic">
          This verdict represents what an interviewer would infer from your decisions. 
          In real interviews, the emphasis is on your reasoning process, not just the outcomes.
        </p>
      </div>
    </div>
  );
}
