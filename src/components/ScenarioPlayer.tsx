'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Scenario, ScenarioState, DecisionPoint } from '@/engine/types';
import {
  initializeScenarioState,
  processDecision,
  getCurrentDecisionPoint,
} from '@/engine/decision-engine';
import DecisionCard from './DecisionCard';
import SignalDisplay from './SignalDisplay';
import VerdictScreen from './VerdictScreen';

interface ScenarioPlayerProps {
  scenario: Omit<Scenario, 'verdictLogic'>;
}

export default function ScenarioPlayer({ scenario }: ScenarioPlayerProps) {
  const [state, setState] = useState<ScenarioState>(() =>
    initializeScenarioState(scenario as Scenario)
  );
  const [showIntro, setShowIntro] = useState(true);

  const currentPoint = getCurrentDecisionPoint(scenario as Scenario, state);

  const handleDecision = (decisionId: string) => {
    const newState = processDecision(scenario as Scenario, state, decisionId);
    setState(newState);
  };

  if (showIntro) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-[var(--muted-foreground)] hover:text-[var(--primary)] mb-4 inline-block"
          >
            ← Back to scenarios
          </Link>
          <h1 className="text-4xl font-bold mb-2">{scenario.title}</h1>
          <p className="text-[var(--muted-foreground)]">{scenario.domain}</p>
        </div>

        {/* Intro Brief */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Scenario Brief</h2>
          <p className="text-lg leading-relaxed whitespace-pre-line">
            {scenario.introBrief}
          </p>
        </div>

        {/* Context Boxes */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Stakeholders */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 text-[var(--primary)]">
              Stakeholders
            </h3>
            <ul className="space-y-2">
              {scenario.stakeholders.map((stakeholder, idx) => (
                <li key={idx} className="text-sm text-[var(--muted-foreground)]">
                  • {stakeholder}
                </li>
              ))}
            </ul>
          </div>

          {/* Constraints */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 text-[var(--primary)]">
              Constraints
            </h3>
            <ul className="space-y-2">
              {scenario.constraints.map((constraint, idx) => (
                <li key={idx} className="text-sm text-[var(--muted-foreground)]">
                  • {constraint}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Start Button */}
        <div className="text-center">
          <button
            onClick={() => setShowIntro(false)}
            className="bg-[var(--primary)] text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Begin Scenario
          </button>
        </div>
      </div>
    );
  }

  if (state.completed) {
    return <VerdictScreen state={state} scenario={scenario} />;
  }

  if (!currentPoint) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16">
        <p>Error: No decision point found</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Progress Indicator */}
      <div className="mb-8">
        <Link
          href="/"
          className="text-[var(--muted-foreground)] hover:text-[var(--primary)] mb-4 inline-block"
        >
          ← Back to scenarios
        </Link>
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold">{scenario.title}</h1>
          <span className="text-sm text-[var(--muted-foreground)]">
            Decision {state.decisionsHistory.length + 1}
          </span>
        </div>
        <div className="text-sm text-[var(--muted-foreground)]">
          {state.accumulatedSignals.length} signals accumulated
        </div>
      </div>

      {/* Current Decision Point */}
      <div className="mb-8">
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-8 mb-6">
          <h2 className="text-2xl font-semibold mb-4">{currentPoint.brief}</h2>
          <p className="text-lg text-[var(--muted-foreground)] mb-4 leading-relaxed">
            {currentPoint.context}
          </p>
          {currentPoint.pressure && (
            <div className="bg-[var(--secondary)] border border-[var(--border)] rounded-lg p-4 mt-4">
              <p className="text-sm font-semibold text-orange-400 mb-1">
                ⚠️ Pressure Point
              </p>
              <p className="text-sm text-[var(--muted-foreground)]">
                {currentPoint.pressure}
              </p>
            </div>
          )}
        </div>

        {/* Decision Options */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold mb-4">What do you do?</h3>
          {currentPoint.decisions.map((decision) => (
            <DecisionCard
              key={decision.id}
              decision={decision}
              onSelect={() => handleDecision(decision.id)}
            />
          ))}
        </div>
      </div>

      {/* Signals Display (if any accumulated) */}
      {state.accumulatedSignals.length > 0 && (
        <div className="mt-8">
          <SignalDisplay signals={state.accumulatedSignals} />
        </div>
      )}
    </div>
  );
}
