'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { InterviewSession } from '@/types';
import { buildDecisionTrail } from '@/lib/trail-analysis';
import { scenarios } from '@/lib/scenarios';

export default function ResultsPage() {
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [showShareLink, setShowShareLink] = useState(false);

  useEffect(() => {
    const storedSession = localStorage.getItem('interviewSession');
    if (storedSession) {
      setSession(JSON.parse(storedSession));
    }
  }, []);

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-xl text-gray-600 dark:text-gray-400">No session found</p>
          <Link
            href="/candidate"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Start New Session
          </Link>
        </div>
      </div>
    );
  }

  const trail = buildDecisionTrail(session.id, session.responses);
  const { summary } = trail;

  const handleShare = () => {
    const sessionData = encodeURIComponent(JSON.stringify(session));
    const shareUrl = `${window.location.origin}/interviewer?session=${sessionData}`;
    navigator.clipboard.writeText(shareUrl);
    setShowShareLink(true);
    setTimeout(() => setShowShareLink(false), 3000);
  };

  const totalTime = session.completedAt && session.startedAt
    ? Math.floor((session.completedAt - session.startedAt) / 1000 / 60)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Interview Complete! 🎉
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's your decision trail and signals generated
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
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
              Strong Positive Signals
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

        {/* Strengths */}
        {summary.strengths.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              💪 Your Strengths
            </h2>
            <ul className="space-y-2">
              {summary.strengths.map((strength, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-700 dark:text-gray-300">{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Areas for Improvement */}
        {summary.areasForImprovement.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              📈 Growth Opportunities
            </h2>
            <ul className="space-y-2">
              {summary.areasForImprovement.map((area, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-orange-500 mr-2">→</span>
                  <span className="text-gray-700 dark:text-gray-300">{area}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Decision Trail */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📊 Your Decision Trail
          </h2>
          <div className="space-y-6">
            {trail.path.map((node, index) => {
              const scenario = scenarios.find(s => s.id === node.scenarioId);
              return (
                <div key={index} className="border-l-4 border-blue-600 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {node.scenarioTitle}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {node.question}
                      </p>
                    </div>
                    {scenario && (
                      <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">
                        {scenario.category}
                      </span>
                    )}
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-3 mb-2">
                    <p className="text-sm text-gray-800 dark:text-gray-200">
                      <strong>Your Choice:</strong> {node.selectedOption}
                    </p>
                    {node.rationale && (
                      <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                        <strong>Your Reasoning:</strong> {node.rationale}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    {node.consequences.slice(0, 2).map((consequence, cIndex) => (
                      <div key={cIndex} className="text-sm">
                        <span className={`font-medium ${
                          consequence.severity === 'high' ? 'text-red-600 dark:text-red-400' :
                          consequence.severity === 'medium' ? 'text-orange-600 dark:text-orange-400' :
                          'text-green-600 dark:text-green-400'
                        }`}>
                          {consequence.type}:
                        </span>
                        <span className="text-gray-700 dark:text-gray-300 ml-2">
                          {consequence.description}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleShare}
            className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            {showShareLink ? '✓ Link Copied!' : 'Share with Interviewer'}
          </button>
          <Link
            href="/candidate"
            onClick={() => localStorage.removeItem('interviewSession')}
            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
          >
            Try Again
          </Link>
          <Link
            href="/"
            className="flex-1 px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors text-center"
          >
            Home
          </Link>
        </div>

        {/* Information */}
        <div className="mt-8 bg-blue-50 dark:bg-gray-700 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
            💡 About These Results
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            This trail shows how your decisions created specific signals for interviewers. 
            Each choice revealed something about your technical judgment, prioritization, and 
            understanding of tradeoffs. In a real interview, an interviewer would use this 
            trail to have deeper conversations about your thinking.
          </p>
        </div>
      </div>
    </div>
  );
}
