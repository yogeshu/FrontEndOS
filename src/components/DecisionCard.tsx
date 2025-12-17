'use client';

import { useState } from 'react';
import { Decision } from '@/engine/types';

interface DecisionCardProps {
  decision: Decision;
  onSelect: () => void;
}

export default function DecisionCard({ decision, onSelect }: DecisionCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [showConsequences, setShowConsequences] = useState(false);

  const handleSelect = () => {
    setShowConsequences(true);
    setTimeout(() => {
      onSelect();
    }, 2000); // Show consequences briefly before moving to next decision
  };

  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg overflow-hidden hover:border-[var(--primary)] transition-colors">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-6"
      >
        <div className="flex items-start justify-between">
          <p className="text-lg font-medium pr-4">{decision.text}</p>
          <span className="text-[var(--muted-foreground)] text-sm flex-shrink-0">
            {expanded ? '▼' : '▶'}
          </span>
        </div>
        {decision.context && !expanded && (
          <p className="text-sm text-[var(--muted-foreground)] mt-2">
            Click to see more context...
          </p>
        )}
      </button>

      {expanded && (
        <div className="px-6 pb-6 border-t border-[var(--border)] pt-4">
          {decision.context && (
            <div className="mb-4">
              <p className="text-sm font-semibold text-[var(--primary)] mb-2">
                Context
              </p>
              <p className="text-sm text-[var(--muted-foreground)]">
                {decision.context}
              </p>
            </div>
          )}

          {decision.consequences.length > 0 && (
            <div className="mb-4">
              <p className="text-sm font-semibold text-[var(--primary)] mb-2">
                Likely Consequences
              </p>
              <div className="space-y-2">
                {decision.consequences.map((consequence) => (
                  <div
                    key={consequence.id}
                    className="text-sm bg-[var(--secondary)] rounded p-3"
                  >
                    <span
                      className={`text-xs font-semibold mr-2 ${
                        consequence.impact === 'immediate'
                          ? 'text-orange-400'
                          : consequence.impact === 'short-term'
                          ? 'text-yellow-400'
                          : 'text-blue-400'
                      }`}
                    >
                      {consequence.impact.toUpperCase()}
                    </span>
                    <span className="text-[var(--muted-foreground)]">
                      {consequence.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!showConsequences ? (
            <button
              onClick={handleSelect}
              className="w-full bg-[var(--primary)] text-white px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Choose This Option
            </button>
          ) : (
            <div className="text-center">
              <div className="bg-green-900/20 border border-green-700 rounded-lg p-4">
                <p className="text-green-400 font-semibold mb-2">
                  ✓ Decision Recorded
                </p>
                <p className="text-sm text-[var(--muted-foreground)]">
                  Processing consequences and signals...
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
