'use server';
/**
 * @fileOverview This file contains a Genkit flow for answering natural language questions about retreat or trip listings.
 *
 * - askAboutRetreatOrTripDetails - A function that handles asking questions about a listing.
 * - AskAboutRetreatOrTripDetailsInput - The input type for the askAboutRetreatOrTripDetails function.
 * - AskAboutRetreatOrTripDetailsOutput - The return type for the askAboutRetreatOrTripDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskAboutRetreatOrTripDetailsInputSchema = z.object({
  listingDescription: z
    .string()
    .describe('The detailed description of the yoga retreat or group trip.'),
  question: z.string().describe('The natural language question about the listing.'),
});
export type AskAboutRetreatOrTripDetailsInput = z.infer<typeof AskAboutRetreatOrTripDetailsInputSchema>;

const AskAboutRetreatOrTripDetailsOutputSchema = z.object({
  answer: z.string().describe('The accurate, context-aware answer to the question.'),
});
export type AskAboutRetreatOrTripDetailsOutput = z.infer<typeof AskAboutRetreatOrTripDetailsOutputSchema>;

export async function askAboutRetreatOrTripDetails(
  input: AskAboutRetreatOrTripDetailsInput
): Promise<AskAboutRetreatOrTripDetailsOutput> {
  return askAboutRetreatOrTripDetailsFlow(input);
}

const askAboutRetreatOrTripDetailsPrompt = ai.definePrompt({
  name: 'askAboutRetreatOrTripDetailsPrompt',
  input: {schema: AskAboutRetreatOrTripDetailsInputSchema},
  output: {schema: AskAboutRetreatOrTripDetailsOutputSchema},
  prompt: `You are an AI assistant tasked with answering questions about retreat or trip listings.
Answer the following question based ONLY on the provided listing description. If the information is not explicitly available in the description, state that you don't have the information and avoid hallucinating.

Listing Description: {{{listingDescription}}}
Question: {{{question}}}`,
});

const askAboutRetreatOrTripDetailsFlow = ai.defineFlow(
  {
    name: 'askAboutRetreatOrTripDetailsFlow',
    inputSchema: AskAboutRetreatOrTripDetailsInputSchema,
    outputSchema: AskAboutRetreatOrTripDetailsOutputSchema,
  },
  async input => {
    const {output} = await askAboutRetreatOrTripDetailsPrompt(input);
    return output!;
  }
);
