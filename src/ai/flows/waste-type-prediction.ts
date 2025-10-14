'use server';

/**
 * @fileOverview Predicts the type of waste for different locations based on historical data.
 *
 * - predictWasteType - Predicts the type of waste for a given location.
 * - WasteTypePredictionInput - The input type for the predictWasteType function.
 * - WasteTypePredictionOutput - The return type for the predictWasteType function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WasteTypePredictionInputSchema = z.object({
  location: z.string().describe('The location for which to predict waste type.'),
  pastRecords: z.string().describe('Historical waste records for the location.'),
});
export type WasteTypePredictionInput = z.infer<typeof WasteTypePredictionInputSchema>;

const WasteTypePredictionOutputSchema = z.object({
  predictedWasteKg: z.number().describe('The predicted weight of waste in kilograms.'),
  wasteType: z.enum(['biodegradable', 'recyclable', 'hazardous']).describe('The predicted type of waste.'),
  priority: z.enum(['low', 'medium', 'high']).describe('The priority for waste collection.'),
});
export type WasteTypePredictionOutput = z.infer<typeof WasteTypePredictionOutputSchema>;

export async function predictWasteType(input: WasteTypePredictionInput): Promise<WasteTypePredictionOutput> {
  return predictWasteTypeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'wasteTypePredictionPrompt',
  input: {schema: WasteTypePredictionInputSchema},
  output: {schema: WasteTypePredictionOutputSchema},
  prompt: `You are an expert in waste management and logistics. Based on the historical waste records for a given location, predict the type of waste, its weight in kilograms, and the priority for collection.

Location: {{{location}}}
Past Records: {{{pastRecords}}}

Consider factors such as population density, commercial activity, and seasonal variations.

Output the prediction in JSON format. Prioritize waste types that are most common in the provided records, and assign a higher priority to locations with larger predicted waste volumes.
`,
});

const predictWasteTypeFlow = ai.defineFlow(
  {
    name: 'predictWasteTypeFlow',
    inputSchema: WasteTypePredictionInputSchema,
    outputSchema: WasteTypePredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
