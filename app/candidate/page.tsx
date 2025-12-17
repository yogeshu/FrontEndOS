'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { scenarios } from '@/lib/scenarios';
import { Scenario, CandidateResponse, InterviewSession } from '@/types';

export default function CandidatePage() {
  const router = useRouter();
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [currentDecisionIndex, setCurrentDecisionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [rationale, setRationale] = useState('');
  const [startTime, setStartTime] = useState<number>(Date.now());

  useEffect(() => {
    // Initialize or restore session
    const storedSession = localStorage.getItem('interviewSession');
    if (storedSession) {
      const parsed = JSON.parse(storedSession);
      setSession(parsed);
      // Find where we left off
      if (parsed.responses.length > 0) {
        const lastResponse = parsed.responses[parsed.responses.length - 1];
        const scenarioIndex = scenarios.findIndex(s => s.id === lastResponse.scenarioId);
        if (scenarioIndex !== -1) {
          const scenario = scenarios[scenarioIndex];
          const decisionIndex = scenario.decisions.findIndex(d => d.id === lastResponse.decisionId);
          if (decisionIndex === scenario.decisions.length - 1) {
            // Move to next scenario
            setCurrentScenarioIndex(scenarioIndex + 1);
            setCurrentDecisionIndex(0);
          } else {
            // Next decision in same scenario
            setCurrentScenarioIndex(scenarioIndex);
            setCurrentDecisionIndex(decisionIndex + 1);
          }
        }
      }
    } else {
      // Create new session
      const newSession: InterviewSession = {
        id: `session-${Date.now()}`,
        startedAt: Date.now(),
        scenarios: scenarios.map(s => s.id),
        responses: [],
        overallSignals: []
      };
      setSession(newSession);
      localStorage.setItem('interviewSession', JSON.stringify(newSession));
    }
  }, []);

  const currentScenario = scenarios[currentScenarioIndex];
  const currentDecision = currentScenario?.decisions[currentDecisionIndex];
  const isComplete = currentScenarioIndex >= scenarios.length;

  const handleSubmitDecision = () => {
    if (!selectedOption || !session || !currentScenario || !currentDecision) return;

    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    
    const response: CandidateResponse = {
      scenarioId: currentScenario.id,
      decisionId: currentDecision.id,
      selectedOptionId: selectedOption,
      rationale: rationale.trim() || undefined,
      timestamp: Date.now(),
      timeSpent
    };

    const updatedSession = {
      ...session,
      responses: [...session.responses, response]
    };

    setSession(updatedSession);
    localStorage.setItem('interviewSession', JSON.stringify(updatedSession));

    // Reset for next decision
    setSelectedOption('');
    setRationale('');
    setStartTime(Date.now());

    // Move to next decision or scenario
    if (currentDecisionIndex < currentScenario.decisions.length - 1) {
      setCurrentDecisionIndex(currentDecisionIndex + 1);
    } else if (currentScenarioIndex < scenarios.length - 1) {
      setCurrentScenarioIndex(currentScenarioIndex + 1);
      setCurrentDecisionIndex(0);
    } else {
      // Complete the session
      const completedSession = {
        ...updatedSession,
        completedAt: Date.now()
      };
      setSession(completedSession);
      localStorage.setItem('interviewSession', JSON.stringify(completedSession));
      router.push('/candidate/results');
    }
  };

  const handleRestart = () => {
    localStorage.removeItem('interviewSession');
    window.location.reload();
  };

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (isComplete) {
    return null; // Will redirect to results
  }

  if (!currentScenario || !currentDecision) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-xl">Loading scenario...</p>
        </div>
      </div>
    );
  }

  const progress = session.responses.length > 0 
    ? ((session.responses.length / scenarios.reduce((sum, s) => sum + s.decisions.length, 0)) * 100)
    : ((currentScenarioIndex * scenarios[0].decisions.length + currentDecisionIndex + 1) / 
       (scenarios.length * scenarios[0].decisions.length)) * 100;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Frontend Interview OS
            </h1>
            <button
              onClick={handleRestart}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              Restart
            </button>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Scenario {currentScenarioIndex + 1} of {scenarios.length} • 
            Decision {currentDecisionIndex + 1} of {currentScenario.decisions.length}
          </p>
        </div>

        {/* Scenario Context */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full mb-2">
                {currentScenario.category}
              </span>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentScenario.title}
              </h2>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {currentScenario.difficulty}
            </span>
          </div>
          
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {currentScenario.description}
          </p>
          
          <div className="bg-gray-50 dark:bg-gray-700 rounded p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Context:</h3>
            <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono">
              {currentScenario.context}
            </pre>
          </div>
        </div>

        {/* Decision */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {currentDecision.question}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {currentDecision.description}
          </p>

          {/* Options */}
          <div className="space-y-4 mb-6">
            {currentDecision.options.map((option) => (
              <label
                key={option.id}
                className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedOption === option.id
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <input
                  type="radio"
                  name="option"
                  value={option.id}
                  checked={selectedOption === option.id}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="mr-3"
                />
                <span className="text-gray-900 dark:text-white font-medium">
                  {option.text}
                </span>
              </label>
            ))}
          </div>

          {/* Rationale */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Explain your reasoning (optional but recommended):
            </label>
            <textarea
              value={rationale}
              onChange={(e) => setRationale(e.target.value)}
              placeholder="Why did you choose this option? What tradeoffs did you consider?"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={4}
            />
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmitDecision}
            disabled={!selectedOption}
            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
              selectedOption
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
            }`}
          >
            {currentDecisionIndex < currentScenario.decisions.length - 1
              ? 'Next Decision'
              : currentScenarioIndex < scenarios.length - 1
              ? 'Next Scenario'
              : 'Complete Interview'}
          </button>
        </div>
      </div>
    </div>
  );
}
