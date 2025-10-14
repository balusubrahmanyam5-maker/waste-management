// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Waste Classification from Image AI agent.
 *
 * - classifyWaste - A function that handles the waste classification process from an image.
 * - ClassifyWasteInput - The input type for the classifyWaste function.
 * - ClassifyWasteOutput - The return type for the classifyWaste function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyWasteInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of waste, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  location: z.string().describe('The location where the waste was found.'),
  timestamp: z.string().describe('The timestamp of when the waste was found.'),
});
export type ClassifyWasteInput = z.infer<typeof ClassifyWasteInputSchema>;

const ClassifyWasteOutputSchema = z.object({
  category: z
    .enum(['biodegradable', 'recyclable', 'hazardous'])
    .describe('The classification of the waste image.'),
});
export type ClassifyWasteOutput = z.infer<typeof ClassifyWasteOutputSchema>;

export async function classifyWaste(input: ClassifyWasteInput): Promise<ClassifyWasteOutput> {
  return classifyWasteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyWastePrompt',
  input: {schema: ClassifyWasteInputSchema},
  output: {schema: ClassifyWasteOutputSchema},
  prompt: `You are an expert waste classifier. You will classify the waste in the image as either biodegradable, recyclable, or hazardous.

Location: {{{location}}}
Timestamp: {{{timestamp}}}
Photo: {{media url=photoDataUri}}

Based on the image classify the waste into one of the following categories: biodegradable, recyclable, or hazardous.
`,
});

const classifyWasteFlow = ai.defineFlow(
  {
    name: 'classifyWasteFlow',
    inputSchema: ClassifyWasteInputSchema,
    outputSchema: ClassifyWasteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
