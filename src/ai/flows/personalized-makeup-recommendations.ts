'use server';

/**
 * @fileOverview A flow to provide personalized makeup recommendations based on user preferences,
 *               skin tone, and trending looks.
 *
 * - personalizedMakeupRecommendations - A function that generates personalized makeup recommendations.
 * - PersonalizedMakeupRecommendationsInput - The input type for the personalizedMakeupRecommendations function.
 * - PersonalizedMakeupRecommendationsOutput - The return type for the personalizedMakeupRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMakeupRecommendationsInputSchema = z.object({
  skinTone: z
    .string()
    .describe('The user\u0027s skin tone (e.g., fair, medium, dark).'),
  frequentlyUsedProducts: z
    .string()
    .describe('A list of makeup products the user frequently uses.'),
  trendingLooks: z
    .string()
    .describe('A list of current trending makeup looks.'),
});
export type PersonalizedMakeupRecommendationsInput = z.infer<
  typeof PersonalizedMakeupRecommendationsInputSchema
>;

const PersonalizedMakeupRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of personalized makeup recommendations.'),
});
export type PersonalizedMakeupRecommendationsOutput = z.infer<
  typeof PersonalizedMakeupRecommendationsOutputSchema
>;

export async function personalizedMakeupRecommendations(
  input: PersonalizedMakeupRecommendationsInput
): Promise<PersonalizedMakeupRecommendationsOutput> {
  return personalizedMakeupRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedMakeupRecommendationsPrompt',
  input: {schema: PersonalizedMakeupRecommendationsInputSchema},
  output: {schema: PersonalizedMakeupRecommendationsOutputSchema},
  prompt: `You are a personal makeup assistant. Based on the user's skin tone,
  frequently used products, and trending looks, provide personalized makeup recommendations.

  Skin Tone: {{{skinTone}}}
  Frequently Used Products: {{{frequentlyUsedProducts}}}
  Trending Looks: {{{trendingLooks}}}

  Recommendations:`, // Ensure this is the right field name
});

const personalizedMakeupRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedMakeupRecommendationsFlow',
    inputSchema: PersonalizedMakeupRecommendationsInputSchema,
    outputSchema: PersonalizedMakeupRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
