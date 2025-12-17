'use client';

import { Signal } from '@/engine/types';
import { aggregateSignalsByMetaSkill } from '@/engine/signals';

interface SignalDisplayProps {
  signals: Signal[];
}

export default function SignalDisplay({ signals }: SignalDisplayProps) {
  const summary = aggregateSignalsByMetaSkill(signals);

  // Group signals by meta-skill for display
  const groupedSignals: Record<string, Signal[]> = {};
  signals.forEach((signal) => {
    if (!groupedSignals[signal.metaSkill]) {
      groupedSignals[signal.metaSkill] = [];
    }
    groupedSignals[signal.metaSkill].push(signal);
  });

  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">
        Signals Observed (What the Interviewer Sees)
      </h3>
      
      {/* Signal Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {Object.entries(summary).map(([skill, score]) => {
          const skillName = skill.replace(/-/g, ' ');
          const isPositive = score > 0;
          const isNegative = score < 0;
          
          return (
            <div
              key={skill}
              className="bg-[var(--secondary)] rounded-lg p-3 text-center"
            >
              <p className="text-xs text-[var(--muted-foreground)] mb-1 capitalize">
                {skillName}
              </p>
              <p
                className={`text-lg font-bold ${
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

      {/* Recent Signals */}
      <div>
        <p className="text-sm font-semibold text-[var(--muted-foreground)] mb-3">
          Recent Signals ({signals.length} total)
        </p>
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {signals.slice(-5).reverse().map((signal, idx) => (
            <div
              key={`${signal.id}-${idx}`}
              className={`text-sm rounded p-3 ${
                signal.valence === 'positive'
                  ? 'bg-green-900/20 border border-green-700'
                  : signal.valence === 'negative'
                  ? 'bg-red-900/20 border border-red-700'
                  : 'bg-gray-800/20 border border-gray-700'
              }`}
            >
              <div className="flex items-start justify-between mb-1">
                <span
                  className={`font-semibold ${
                    signal.valence === 'positive'
                      ? 'text-green-400'
                      : signal.valence === 'negative'
                      ? 'text-red-400'
                      : 'text-gray-400'
                  }`}
                >
                  {signal.valence === 'positive' ? '✓' : signal.valence === 'negative' ? '✗' : '○'}{' '}
                  {signal.name}
                </span>
                <span className="text-xs text-[var(--muted-foreground)] capitalize">
                  {signal.metaSkill.replace(/-/g, ' ')}
                </span>
              </div>
              <p className="text-xs text-[var(--muted-foreground)]">
                {signal.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-[var(--border)]">
        <p className="text-xs text-[var(--muted-foreground)] italic">
          These signals represent what an interviewer infers from your decisions. 
          They accumulate throughout the scenario to form an overall evaluation.
        </p>
      </div>
    </div>
  );
}
