'use client';

import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { addArtifactAction } from '@/app/actions';
import type { Artifact, Period } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = { message: null, errors: null, artifact: null };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Generate and Add
    </Button>
  );
}

type AddArtifactDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onArtifactAdded: (artifact: Artifact) => void;
  periods: Period[];
};

export default function AddArtifactDialog({ isOpen, onOpenChange, onArtifactAdded, periods }: AddArtifactDialogProps) {
  const [state, formAction] = useFormState(addArtifactAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [id, setId] = useState('');

  useEffect(() => {
    if (isOpen) {
      setId(crypto.randomUUID());
    }
  }, [isOpen]);

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Error adding artifact",
        description: Object.values(state.errors).flat().join('\n'),
      });
    }

    if (state.message && !state.errors && state.artifact) {
      toast({
        title: "Success",
        description: state.message,
      });
      onArtifactAdded(state.artifact);
      onOpenChange(false);
      formRef.current?.reset();
    }
  }, [state, onArtifactAdded, onOpenChange, toast]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Add New Artifact</DialogTitle>
          <DialogDescription>
            Enter the details of the artifact. Our AI will generate the historical context.
          </DialogDescription>
        </DialogHeader>
        <form ref={formRef} action={formAction} className="grid gap-4 py-4">
          <input type="hidden" name="id" value={id} />
          <div className="grid gap-2">
            <Label htmlFor="artifactName">Artifact Name</Label>
            <Input id="artifactName" name="artifactName" placeholder="e.g., Dancing Girl of Mohenjo-Daro" required />
            {state.errors?.artifactName && <p className="text-sm text-destructive">{state.errors.artifactName[0]}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="origin">Origin</Label>
            <Input id="origin" name="origin" placeholder="e.g., Mohenjo-Daro, Indus Valley" required />
            {state.errors?.origin && <p className="text-sm text-destructive">{state.errors.origin[0]}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="period">Historical Period</Label>
            <Select name="period" required>
              <SelectTrigger id="period">
                <SelectValue placeholder="Select a period" />
              </SelectTrigger>
              <SelectContent>
                {periods.map(p => (
                  <SelectItem key={p.name} value={p.name}>{p.name} ({p.year})</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {state.errors?.period && <p className="text-sm text-destructive">{state.errors.period[0]}</p>}
          </div>
          <DialogFooter>
             <DialogClose asChild>
                <Button type="button" variant="secondary">
                    Cancel
                </Button>
            </DialogClose>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
