'use server';

/**
 * @fileOverview An AI agent to assist customers with app navigation.
 *
 * - provideAppNavigationAssistance - A function that helps users navigate the app.
 * - AppNavigationInput - The input type for the provideAppNavigationAssistance function.
 * - AppNavigationOutput - The return type for the provideAppNavigationAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AppNavigationInputSchema = z.object({
  query: z
    .string()
    .describe(
      'The user query regarding app navigation, specifying what information or section they are looking for.'
    ),
});
export type AppNavigationInput = z.infer<typeof AppNavigationInputSchema>;

const AppNavigationOutputSchema = z.object({
  instructions: z
    .string()
    .describe(
      'Clear and concise instructions on how to navigate to the requested information or section within the app.'
    ),
});
export type AppNavigationOutput = z.infer<typeof AppNavigationOutputSchema>;

export async function provideAppNavigationAssistance(input: AppNavigationInput): Promise<AppNavigationOutput> {
  return provideAppNavigationAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'appNavigationPrompt',
  input: {schema: AppNavigationInputSchema},
  output: {schema: AppNavigationOutputSchema},
  prompt: `You are a helpful AI assistant designed to guide users through an e-commerce application for custom wood designs and projects.

  A customer is asking for help navigating the app. Provide clear, step-by-step instructions to help them find the information or section they need.
  Keep the instructions brief and easy to follow.

  Customer query: {{{query}}}
  `,
});

const provideAppNavigationAssistanceFlow = ai.defineFlow(
  {
    name: 'provideAppNavigationAssistanceFlow',
    inputSchema: AppNavigationInputSchema,
    outputSchema: AppNavigationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
