import type { Period, Artifact } from '@/lib/types';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import ArtifactCard from './artifact-card';
import { Separator } from '@/components/ui/separator';

type TimelineProps = {
  periods: Period[];
  artifacts: Artifact[];
  onArtifactClick: (artifact: Artifact) => void;
};

export default function Timeline({ periods, artifacts, onArtifactClick }: TimelineProps) {
  return (
    <div className="container mx-auto py-8">
      <ScrollArea className="w-full">
        <div className="flex space-x-8 pb-4">
          {periods.map((period) => {
            const periodArtifacts = artifacts.filter(a => a.period === period.name);
            return (
              <div key={period.name} className="min-w-[320px] flex-shrink-0">
                <div className="p-4 rounded-lg bg-card/50 border h-full">
                  <h2 className="text-xl font-bold font-headline text-accent">{period.name}</h2>
                  <p className="text-sm text-muted-foreground mb-4">{period.year}</p>
                  <Separator className="mb-4 bg-primary/20" />
                  {periodArtifacts.length > 0 ? (
                    <div className="space-y-4">
                      {periodArtifacts.map(artifact => (
                        <ArtifactCard key={artifact.id} artifact={artifact} onClick={() => onArtifactClick(artifact)} />
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-48 rounded-md border-2 border-dashed text-muted-foreground">
                      <p>No artifacts for this period.</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
