'use server';

import { generateArtifactDetails } from '@/ai/flows/generate-artifact-details';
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

export async function addArtifactAction(prevState: FormState, formData: FormData): Promise<FormState> {
  try {
    const validatedFields = addArtifactSchema.safeParse({
      artifactName: formData.get('artifactName'),
      period: formData.get('period'),
      origin: formData.get('origin'),
      id: formData.get('id'),
    });

    if (!validatedFields.success) {
      return {
        message: 'Invalid form data.',
        errors: validatedFields.error.flatten().fieldErrors,
        artifact: null,
      };
    }

    const { artifactName, period, origin, id } = validatedFields.data;

    const aiDetails = await generateArtifactDetails({
      artifactName,
      period,
      origin,
    });
    
    const randomImage = PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)];

    const newArtifact: Artifact = {
      id,
      name: artifactName,
      period,
      origin,
      description: aiDetails.description,
      historicalContext: aiDetails.historicalContext,
      additionalDetails: aiDetails.additionalDetails,
      imageUrl: randomImage.imageUrl,
      imageHint: randomImage.imageHint
    };

    return {
      message: 'Artifact created successfully.',
      errors: null,
      artifact: newArtifact,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An unexpected error occurred while generating artifact details.',
      errors: null,
      artifact: null,
    };
  }
}
