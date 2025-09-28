import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Artifact } from '@/lib/types';

type ArtifactCardProps = {
  artifact: Artifact;
  onClick: () => void;
};

export default function ArtifactCard({ artifact, onClick }: ArtifactCardProps) {
  return (
    <Card
      className="w-full cursor-pointer overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:scale-105 border-primary/20 hover:border-primary/50"
      onClick={onClick}
    >
      <CardHeader className="p-4">
        <CardTitle className="font-headline text-base truncate">{artifact.name}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative aspect-[4/3]">
          <Image
            src={artifact.imageUrl}
            alt={artifact.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={artifact.imageHint}
          />
        </div>
      </CardContent>
    </Card>
  );
}
