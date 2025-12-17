import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl w-full space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
            Frontend Interview OS
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Practice judgment in realistic scenarios. See how you think, not just what you know.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="space-y-2">
                <div className="text-3xl">🎯</div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Real Scenarios
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Face realistic frontend challenges involving performance, accessibility, architecture, and more.
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl">⚖️</div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Make Tradeoffs
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Every decision has consequences. Learn to evaluate tradeoffs in maintainability, performance, and UX.
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl">📊</div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Generate Signals
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Your choices create an explicit trail showing your technical judgment and thought process.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/candidate"
                className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Start as Candidate
              </Link>
              <Link
                href="/interviewer"
                className="px-8 py-4 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                View as Interviewer
              </Link>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No signup required. Practice freely or use in actual interviews.
            </p>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-gray-700 rounded-lg p-6 text-left">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
            💡 Product Vision
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300 italic">
            "A Frontend Interview Operating System that lets candidates practice judgment in realistic scenarios 
            and lets interviewers see how they think, not just what they know. Every interaction produces an 
            explicit trail of decisions → consequences → signals, making interviews less opaque and more about 
            real tradeoffs."
          </p>
        </div>
      </div>
    </main>
  );
}
