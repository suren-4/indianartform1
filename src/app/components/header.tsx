'use client';

import { Palette, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

type HeaderProps = {
  onAddArtifact: () => void;
};

export default function Header({ onAddArtifact }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex items-center">
          <Palette className="h-6 w-6 mr-2 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-primary">
            ChronoArte
          </h1>
        </div>
        <nav className="flex flex-1 items-center justify-end space-x-4">
          <Button onClick={onAddArtifact}>
            <Plus className="mr-2 h-4 w-4" />
            Add Artifact
          </Button>
        </nav>
      </div>
    </header>
  );
}
