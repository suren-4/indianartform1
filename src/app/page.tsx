'use client';

import { useState } from 'react';
import type { Artifact, Period } from '@/lib/types';
import Header from './components/header';
import Timeline from './components/timeline';
import AddArtifactDialog from './components/add-artifact-dialog';
import ArtifactDetailDialog from './components/artifact-detail-dialog';
import { Palette } from 'lucide-react';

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
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);
  const [isDetailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);

  const handleAddArtifact = () => {
    setAddDialogOpen(true);
  };

  const handleArtifactAdded = (newArtifact: Artifact) => {
    setArtifacts(prev => [...prev, newArtifact].sort((a, b) => {
      const periodAIndex = historicalPeriods.findIndex(p => p.name === a.period);
      const periodBIndex = historicalPeriods.findIndex(p => p.name === b.period);
      return periodAIndex - periodBIndex;
    }));
  };

  const handleArtifactClick = (artifact: Artifact) => {
    setSelectedArtifact(artifact);
    setDetailDialogOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header onAddArtifact={handleAddArtifact} />
      <main className="flex-1 flex flex-col">
        {artifacts.length > 0 ? (
          <Timeline
            periods={historicalPeriods}
            artifacts={artifacts}
            onArtifactClick={handleArtifactClick}
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <Palette className="w-24 h-24 text-primary/80 mb-6" />
            <h2 className="text-4xl font-bold font-headline text-primary">Welcome to ChronoArte</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Your interactive journey through Indian art history begins here. Add your first artifact to populate the timeline.
            </p>
          </div>
        )}
      </main>

      <AddArtifactDialog
        isOpen={isAddDialogOpen}
        onOpenChange={setAddDialogOpen}
        onArtifactAdded={handleArtifactAdded}
        periods={historicalPeriods}
      />

      <ArtifactDetailDialog
        artifact={selectedArtifact}
        isOpen={isDetailDialogOpen}
        onOpenChange={setDetailDialogOpen}
      />
    </div>
  );
}
