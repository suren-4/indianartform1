'use server';

/**
 * @fileOverview Generates descriptions and historical context for artifacts using AI.
 *
 * - generateArtifactDetails - A function that generates artifact details.
 * - GenerateArtifactDetailsInput - The input type for the generateArtifactDetails function.
 * - GenerateArtifactDetailsOutput - The return type for the generateArtifactDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateArtifactDetailsInputSchema = z.object({
  artifactName: z.string().describe('The name of the artifact.'),
  period: z.string().describe('The historical period of the artifact.'),
  origin: z.string().describe('The origin or location of the artifact.'),
});
export type GenerateArtifactDetailsInput = z.infer<typeof GenerateArtifactDetailsInputSchema>;

const GenerateArtifactDetailsOutputSchema = z.object({
  description: z.string().describe('A detailed description of the artifact.'),
  historicalContext: z.string().describe('The historical context of the artifact.'),
  additionalDetails: z.string().optional().describe('Any additional relevant details about the artifact.'),
});
export type GenerateArtifactDetailsOutput = z.infer<typeof GenerateArtifactDetailsOutputSchema>;

export async function generateArtifactDetails(input: GenerateArtifactDetailsInput): Promise<GenerateArtifactDetailsOutput> {
  return generateArtifactDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateArtifactDetailsPrompt',
  input: {schema: GenerateArtifactDetailsInputSchema},
  output: {schema: GenerateArtifactDetailsOutputSchema},
  prompt: `You are an expert in Indian art history. Generate a detailed description and historical context for the following artifact:

Artifact Name: {{{artifactName}}}
Period: {{{period}}}
Origin: {{{origin}}}

Description:
Historical Context:
Additional Details (optional):`,
});

const generateArtifactDetailsFlow = ai.defineFlow(
  {
    name: 'generateArtifactDetailsFlow',
    inputSchema: GenerateArtifactDetailsInputSchema,
    outputSchema: GenerateArtifactDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
