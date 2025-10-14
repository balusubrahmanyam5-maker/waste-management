'use server';

/**
 * @fileOverview Predicts waste volume for different locations based on historical data.
 *
 * - predictWasteVolume - Predicts the waste volume for a given location.
 * - WasteVolumePredictionInput - The input type for the predictWasteVolume function.
 * - WasteVolumePredictionOutput - The return type for the predictWasteVolume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WasteVolumePredictionInputSchema = z.object({
  location: z.string().describe('The location for which to predict waste volume.'),
  wasteType: z.string().describe('The type of waste (e.g., biodegradable, recyclable, hazardous).'),
  historicalData: z.string().describe('Historical waste data for the location and waste type.'),
});
export type WasteVolumePredictionInput = z.infer<typeof WasteVolumePredictionInputSchema>;

const WasteVolumePredictionOutputSchema = z.object({
  predictedWasteKg: z.number().describe('The predicted waste volume in kilograms.'),
  priority: z.string().describe('The priority level for waste collection (e.g., low, medium, high).'),
});
export type WasteVolumePredictionOutput = z.infer<typeof WasteVolumePredictionOutputSchema>;

export async function predictWasteVolume(input: WasteVolumePredictionInput): Promise<WasteVolumePredictionOutput> {
  return predictWasteVolumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'wasteVolumePredictionPrompt',
  input: {schema: WasteVolumePredictionInputSchema},
  output: {schema: WasteVolumePredictionOutputSchema},
  prompt: `You are an expert in waste management and predictive analytics.
  Based on the historical waste data provided, predict the waste volume in kilograms for the specified location and waste type.
  Also, determine the priority level for waste collection based on the predicted volume (low, medium, or high).

  Location: {{{location}}}
  Waste Type: {{{wasteType}}}
  Historical Data: {{{historicalData}}}

  Output the predicted waste volume in kilograms and the priority level for waste collection.
  `,
});

const predictWasteVolumeFlow = ai.defineFlow(
  {
    name: 'predictWasteVolumeFlow',
    inputSchema: WasteVolumePredictionInputSchema,
    outputSchema: WasteVolumePredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
