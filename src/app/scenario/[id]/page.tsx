import { notFound } from 'next/navigation';
import { getScenarioById } from '@/data/scenarios';
import ScenarioPlayer from '@/components/ScenarioPlayer';

interface ScenarioPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ScenarioPage({ params }: ScenarioPageProps) {
  const { id } = await params;
  const scenario = getScenarioById(id);

  if (!scenario) {
    notFound();
  }

  // Extract scenario data without the verdictLogic function
  const { verdictLogic, ...scenarioData } = scenario;

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <ScenarioPlayer scenario={scenarioData} />
    </main>
  );
}
