
'use server';

import { personalizedMakeupRecommendations, PersonalizedMakeupRecommendationsInput } from '@/ai/flows/personalized-makeup-recommendations';

export async function getRecommendations(formData: FormData) {
  try {
    const input: PersonalizedMakeupRecommendationsInput = {
      skinTone: formData.get('skinTone') as string,
      frequentlyUsedProducts: formData.get('frequentlyUsedProducts') as string,
      trendingLooks: formData.get('trendingLooks') as string,
    };
    
    if (!input.skinTone || !input.frequentlyUsedProducts || !input.trendingLooks) {
        return { error: 'All fields are required to generate recommendations.' };
    }

    const result = await personalizedMakeupRecommendations(input);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}
