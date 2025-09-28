'use client';

import { useState } from 'react';
import type { Artifact, Period } from '@/lib/types';
import Header from './components/header';
import Timeline from './components/timeline';
import ArtifactDetailDialog from './components/artifact-detail-dialog';
import { initialArtifacts } from '@/lib/initial-artifacts';

const historicalPeriods: Period[] = [
  { name: "Indus Valley Civilization", year: "3300-1300 BCE" },
  { name: "Vedic Period", year: "1500-500 BCE" },
  { name: "Mauryan Empire", year: "322-185 BCE" },
  { name: "Gupta Empire", year: "320-550 CE" },
  { name: "Medieval Period", year: "550-1526 CE" },
  { name: "Mughal Empire", year: "1526-1857 CE" },
  { name: "Colonial Period", year: "1757-1947 CE" },
  { name: "Modern & Contemporary", year: "1947-Present" },
];

export default function Home() {
  const [artifacts, setArtifacts] = useState<Artifact[]>(initialArtifacts.sort((a, b) => {
    const periodAIndex = historicalPeriods.findIndex(p => p.name === a.period);
    const periodBIndex = historicalPeriods.findIndex(p => p.name === b.period);
    return periodAIndex - periodBIndex;
  }));
  const [isDetailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);

  const handleArtifactClick = (artifact: Artifact) => {
    setSelectedArtifact(artifact);
    setDetailDialogOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 flex flex-col">
        <Timeline
          periods={historicalPeriods}
          artifacts={artifacts}
          onArtifactClick={handleArtifactClick}
        />
      </main>

      <ArtifactDetailDialog
        artifact={selectedArtifact}
        isOpen={isDetailDialogOpen}
        onOpenChange={setDetailDialogOpen}
      />
    </div>
  );
}
