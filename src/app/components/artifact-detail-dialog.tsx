import Image from 'next/image';
import type { Artifact } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

type ArtifactDetailDialogProps = {
  artifact: Artifact | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function ArtifactDetailDialog({ artifact, isOpen, onOpenChange }: ArtifactDetailDialogProps) {
  if (!artifact) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="font-headline text-3xl text-primary">{artifact.name}</DialogTitle>
          <div className="flex items-center gap-2 pt-2 text-sm">
            <Badge variant="secondary">{artifact.period}</Badge>
            <Badge variant="outline">{artifact.origin}</Badge>
          </div>
        </DialogHeader>
        <div className="grid md:grid-cols-2 gap-8 p-6 overflow-hidden flex-1">
          <div className="relative rounded-lg overflow-hidden h-full min-h-[300px]">
            <Image
              src={artifact.imageUrl}
              alt={artifact.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={artifact.imageHint}
            />
          </div>
          <ScrollArea className="h-full">
            <div className="space-y-6 pr-4">
              <div>
                <h3 className="font-bold text-lg font-headline text-accent">Description</h3>
                <p className="text-muted-foreground mt-2">{artifact.description}</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-bold text-lg font-headline text-accent">Historical Context</h3>
                <p className="text-muted-foreground mt-2">{artifact.historicalContext}</p>
              </div>
              {artifact.additionalDetails && (
                <>
                  <Separator />
                  <div>
                    <h3 className="font-bold text-lg font-headline text-accent">Additional Details</h3>
                    <p className="text-muted-foreground mt-2">{artifact.additionalDetails}</p>
                  </div>
                </>
              )}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
