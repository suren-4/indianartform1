'use server';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Artifact } from '@/lib/types';
import { z } from 'zod';

const addArtifactSchema = z.object({
  artifactName: z.string().min(3, 'Artifact name must be at least 3 characters.'),
  period: z.string().min(1, 'Please select a period.'),
  origin: z.string().min(3, 'Origin must be at least 3 characters.'),
  id: z.string(),
});

type FormState = {
  message: string | null;
  errors: {
    artifactName?: string[];
    period?: string[];
    origin?: string[];
  } | null;
  artifact: Artifact | null;
};
