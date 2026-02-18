'use server';
/**
 * @fileOverview A Genkit flow for generating personalized itineraries based on user preferences.
 *
 * - generatePersonalizedItinerary - A function that handles the itinerary generation process.
 * - GeneratePersonalizedItineraryInput - The input type for the generatePersonalizedItinerary function.
 * - GeneratePersonalizedItineraryOutput - The return type for the generatePersonalizedItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EventCategorySchema = z.enum([
  'Music',
  'Food & Dining',
  'Cultural',
  'Adventure',
  'Wellness',
  'Sports',
  'Art & Theater',
  'Nightlife',
]);

const BudgetPreferenceSchema = z.enum([
  'Budget-friendly',
  'Mid-range',
  'Premium',
  'Luxury',
]);

const GeneratePersonalizedItineraryInputSchema = z.object({
  location: z.string().describe('The desired city or region for the itinerary.'),
  startDate:
    z.string().describe('The start date for the itinerary in YYYY-MM-DD format.'),
  endDate:
    z.string().describe('The end date for the itinerary in YYYY-MM-DD format.'),
  interests: z
    .array(EventCategorySchema)
    .describe('A list of user interests to guide event and activity selection.'),
  budget: BudgetPreferenceSchema.describe(
    'User budget preference for the itinerary.'
  ),
});

export type GeneratePersonalizedItineraryInput = z.infer<
  typeof GeneratePersonalizedItineraryInputSchema
>;

const ItineraryEventSchema = z.object({
  title: z.string().describe('The title of the event or activity.'),
  date:
    z.string().describe('The date of the event/activity in YYYY-MM-DD format.'),
  time: z.string().describe('The time of the event/activity in HH:MM format.'),
  location: z
    .string()
    .describe('The specific location or venue of the event/activity.'),
  description: z.string().describe('A brief description of the event or activity.'),
  category: EventCategorySchema.describe(
    'The category of the event or activity.'
  ),
  price:
    z.string().describe('The estimated price for the event/activity (e.g., "Free", "₹500", "₹1500 - ₹2000").'),
});

const GeneratePersonalizedItineraryOutputSchema = z.object({
  itinerary: z
    .array(ItineraryEventSchema)
    .describe('A list of events and activities forming the personalized itinerary.'),
});

export type GeneratePersonalizedItineraryOutput = z.infer<
  typeof GeneratePersonalizedItineraryOutputSchema
>;

const prompt = ai.definePrompt({
  name: 'generatePersonalizedItineraryPrompt',
  input: { schema: GeneratePersonalizedItineraryInputSchema },
  output: { schema: GeneratePersonalizedItineraryOutputSchema },
  prompt: `You are an expert travel planner for Wanderlust Explorer. Your task is to create a detailed and personalized daily itinerary of events and activities for a user based on their preferences.

The itinerary should be diverse, engaging, and fit within the specified dates, location, interests, and budget. For each day, include 2-4 distinct events or activities. Ensure the activities are suitable for the specified budget and interests.

User Preferences:
Location: {{{location}}}
Start Date: {{{startDate}}}
End Date: {{{endDate}}}
Interests: {{#each interests}} "{{{this}}}" {{/each}}
Budget: {{{budget}}}

Categories of events and activities you can use: Music, Food & Dining, Cultural, Adventure, Wellness, Sports, Art & Theater, Nightlife.

Generate the itinerary as a JSON object with a single "itinerary" key, which is an array of event/activity objects. Each event/activity object must strictly adhere to the following schema, including all specified fields and adhering to the described formats. Ensure dates and times are accurate and realistic for a multi-day itinerary.
`,
});

const generatePersonalizedItineraryFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedItineraryFlow',
    inputSchema: GeneratePersonalizedItineraryInputSchema,
    outputSchema: GeneratePersonalizedItineraryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate personalized itinerary.');
    }
    return output;
  }
);

export async function generatePersonalizedItinerary(
  input: GeneratePersonalizedItineraryInput
): Promise<GeneratePersonalizedItineraryOutput> {
  return generatePersonalizedItineraryFlow(input);
}
