'use server';
/**
 * @fileOverview A Genkit flow for summarizing retreat center or group trip listings.
 *
 * - summarizeListing - A function that generates a concise summary of a listing.
 * - SummarizeListingInput - The input type for the summarizeListing function.
 * - SummarizeListingOutput - The return type for the summarizeListing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeListingInputSchema = z.object({
  description: z.string().describe('The full detailed description of a retreat center or group trip.'),
});
export type SummarizeListingInput = z.infer<typeof SummarizeListingInputSchema>;

const SummarizeListingOutputSchema = z.string().describe('A concise, AI-generated summary highlighting key activities, duration, and unique selling points of the listing.');
export type SummarizeListingOutput = z.infer<typeof SummarizeListingOutputSchema>;

export async function summarizeListing(input: SummarizeListingInput): Promise<SummarizeListingOutput> {
  return summarizeListingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeListingPrompt',
  input: {schema: SummarizeListingInputSchema},
  output: {schema: SummarizeListingOutputSchema},
  prompt: `As an expert travel agent, summarize the following retreat center or group trip description into a concise paragraph (max 100 words).
Highlight the most important aspects such as key activities, duration, and unique selling points, so a user can quickly understand if it meets their needs.

Description: {{{description}}}`,
});

const summarizeListingFlow = ai.defineFlow(
  {
    name: 'summarizeListingFlow',
    inputSchema: SummarizeListingInputSchema,
    outputSchema: SummarizeListingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate summary.');
    }
    return output;
  }
);
