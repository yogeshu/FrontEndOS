import Link from 'next/link';
import { getAllScenarios } from '@/data/scenarios';

export default function Home() {
  const scenarios = getAllScenarios();

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-4xl font-bold mb-4">FrontEndOS</h1>
          <p className="text-xl text-[var(--muted-foreground)] mb-6">
            Frontend Interview Operating System
          </p>
          <div className="border-l-4 border-[var(--primary)] pl-6 py-4 bg-[var(--card)] rounded-r-lg">
            <p className="text-lg mb-3">
              A platform that lets candidates practice judgment in realistic scenarios 
              and lets interviewers see how they think, not just what they know.
            </p>
            <p className="text-[var(--muted-foreground)]">
              Every interaction produces an explicit trail of decisions → consequences → signals, 
              making interviews less opaque and more about real tradeoffs.
            </p>
          </div>
        </div>

        {/* Key Principles */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Core Principle</h2>
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-3 text-[var(--primary)]">
              Questions are triggers for judgment, not units of learning
            </h3>
            <p className="text-[var(--muted-foreground)] mb-4">
              If a question can be answered correctly without revealing assumptions, tradeoffs, 
              or prioritization, it must not exist.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div>
                <h4 className="font-semibold text-green-400 mb-2">✓ Allowed</h4>
                <ul className="text-sm text-[var(--muted-foreground)] space-y-1">
                  <li>• Questions embedded inside scenarios</li>
                  <li>• Questions that create ambiguity</li>
                  <li>• Questions that force tradeoffs</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-red-400 mb-2">✗ Forbidden</h4>
                <ul className="text-sm text-[var(--muted-foreground)] space-y-1">
                  <li>• Standalone question lists</li>
                  <li>• "What is X?" recall questions</li>
                  <li>• MCQs with right/wrong grading</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Scenarios List */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Available Scenarios</h2>
          <div className="space-y-4">
            {scenarios.map((scenario) => (
              <Link
                key={scenario.id}
                href={`/scenario/${scenario.id}`}
                className="block bg-[var(--card)] border border-[var(--border)] rounded-lg p-6 hover:border-[var(--primary)] transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold">{scenario.title}</h3>
                  <span className="text-sm px-3 py-1 bg-[var(--secondary)] rounded-full text-[var(--muted-foreground)]">
                    {scenario.domain}
                  </span>
                </div>
                <p className="text-[var(--muted-foreground)] mb-4 line-clamp-3">
                  {scenario.introBrief}
                </p>
                <div className="flex items-center text-sm text-[var(--primary)]">
                  <span>Start Scenario →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-16 pt-8 border-t border-[var(--border)]">
          <p className="text-sm text-[var(--muted-foreground)] text-center">
            This rewards thinking, not memorization. Each scenario reveals how you navigate 
            ambiguity, prioritize under constraints, and make tradeoffs.
          </p>
        </div>
      </div>
    </main>
  );
}
