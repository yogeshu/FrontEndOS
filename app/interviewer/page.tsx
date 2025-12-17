'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { InterviewSession } from '@/types';
import { buildDecisionTrail, getInterviewerInsights } from '@/lib/trail-analysis';
import { scenarios } from '@/lib/scenarios';

function InterviewerContent() {
  const searchParams = useSearchParams();
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const sessionParam = searchParams.get('session');
    if (sessionParam) {
      try {
        const decoded = decodeURIComponent(sessionParam);
        const parsed = JSON.parse(decoded);
        
        // Validate session structure
        if (!parsed || 
            typeof parsed.id !== 'string' || 
            typeof parsed.startedAt !== 'number' ||
            !Array.isArray(parsed.scenarios) ||
            !Array.isArray(parsed.responses) ||
            !Array.isArray(parsed.overallSignals)) {
          setError('Invalid session data structure');
          return;
        }
        
        setSession(parsed);
      } catch (e) {
        setError('Invalid session data');
      }
    }
  }, [searchParams]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center space-y-4">
          <p className="text-xl text-red-600">{error}</p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Interviewer Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              View and analyze candidate decision trails
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              No Session Loaded
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              To view a candidate's results, you need a session link from the candidate.
            </p>
            <div className="bg-blue-50 dark:bg-gray-700 rounded-lg p-6 text-left">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                How to get started:
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>Have the candidate complete an interview session</li>
                <li>Ask them to share their results link with you</li>
                <li>Open that link to view their decision trail and signals</li>
              </ol>
            </div>
            <div className="mt-6">
              <Link
                href="/"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Go Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const trail = buildDecisionTrail(session.id, session.responses);
  const insights = getInterviewerInsights(trail);
  const { summary } = trail;

  const totalTime = session.completedAt && session.startedAt
    ? Math.floor((session.completedAt - session.startedAt) / 1000 / 60)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Interviewer Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Candidate: {session.candidateName || 'Anonymous'} • Session: {new Date(session.startedAt).toLocaleDateString()}
              </p>
            </div>
            <Link
              href="/"
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              Home
            </Link>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {summary.totalDecisions}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Total Decisions
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {summary.strongPositiveSignals}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Strong Positive
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">
              {summary.strongNegativeSignals}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Strong Negative
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-gray-600 dark:text-gray-400 mb-2">
              {totalTime}m
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Total Time
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <span className="text-2xl mr-2">🤖</span>
            AI-Generated Insights
          </h2>
          <div className="space-y-2">
            {insights.map((insight, index) => (
              <p key={index} className="text-gray-800 dark:text-gray-200">
                {insight}
              </p>
            ))}
          </div>
        </div>

        {/* Signal Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📈 Signal Categories
          </h2>
          <div className="space-y-3">
            {Object.entries(summary.categories)
              .sort(([, a], [, b]) => b - a)
              .map(([category, count]) => (
                <div key={category}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700 dark:text-gray-300">{category}</span>
                    <span className="text-gray-600 dark:text-gray-400">{count} signals</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(count / summary.totalDecisions) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Decision Trail Detail */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔍 Detailed Decision Trail
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            Use this trail to probe deeper in your interview conversations
          </p>
          <div className="space-y-8">
            {trail.path.map((node, index) => {
              const scenario = scenarios.find(s => s.id === node.scenarioId);
              const decision = scenario?.decisions.find(d => d.id === node.decisionId);
              const option = decision?.options.find(o => o.text === node.selectedOption);
              
              return (
                <div key={index} className="border-l-4 border-blue-600 pl-6 pb-6 relative">
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </div>
                  
                  {/* Scenario Info */}
                  <div className="mb-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {node.scenarioTitle}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {node.question}
                        </p>
                      </div>
                      {scenario && (
                        <span className="text-xs px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                          {scenario.category}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Candidate's Choice */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-4">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Candidate's Choice:
                    </p>
                    <p className="text-sm text-gray-800 dark:text-gray-200">
                      {node.selectedOption}
                    </p>
                    {node.rationale && (
                      <div className="mt-3 pt-3 border-t border-blue-200 dark:border-blue-800">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                          Their Reasoning:
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                          "{node.rationale}"
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Consequences */}
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Consequences:
                    </p>
                    <div className="space-y-2">
                      {node.consequences.map((consequence, cIndex) => (
                        <div key={cIndex} className="bg-gray-50 dark:bg-gray-700/50 rounded p-3">
                          <div className="flex items-start justify-between mb-1">
                            <span className={`text-sm font-medium ${
                              consequence.severity === 'high' ? 'text-red-600 dark:text-red-400' :
                              consequence.severity === 'medium' ? 'text-orange-600 dark:text-orange-400' :
                              'text-green-600 dark:text-green-400'
                            }`}>
                              {consequence.type}
                            </span>
                            <span className="text-xs px-2 py-1 bg-gray-200 dark:bg-gray-600 rounded">
                              {consequence.severity}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            {consequence.description} - {consequence.impact}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Signals */}
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Signals Generated:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {node.signals.map((signal, sIndex) => (
                        <div
                          key={sIndex}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            signal.type === 'positive'
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200'
                              : signal.type === 'negative'
                              ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                          }`}
                        >
                          {signal.strength === 'strong' ? '⭐ ' : ''}
                          {signal.category}: {signal.description}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interview Probes */}
                  {option && (
                    <div className="mt-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                      <p className="text-sm font-semibold text-purple-900 dark:text-purple-200 mb-2">
                        💬 Suggested Interview Probes:
                      </p>
                      <ul className="text-sm text-purple-800 dark:text-purple-300 space-y-1 list-disc list-inside">
                        <li>What other options did you consider?</li>
                        <li>How would this decision scale as the team/product grows?</li>
                        <li>What would make you reconsider this choice?</li>
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
            📝 Using This Dashboard
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            This decision trail is designed to facilitate deeper interview conversations. Use it to:
          </p>
          <ul className="text-sm text-gray-700 dark:text-gray-300 mt-2 space-y-1 list-disc list-inside">
            <li>Understand the candidate's mental models and priorities</li>
            <li>Probe on specific decisions where you want more depth</li>
            <li>Discuss tradeoffs and alternative approaches</li>
            <li>Assess their ability to articulate reasoning</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function InterviewerPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    }>
      <InterviewerContent />
    </Suspense>
  );
}
