'use server';

/**
 * @fileOverview A flow to answer customer questions about custom wood designs and project options.
 *
 * - answerCustomDesignQuestions - A function that handles the answering process.
 * - AnswerCustomDesignQuestionsInput - The input type for the answerCustomDesignQuestions function.
 * - AnswerCustomDesignQuestionsOutput - The return type for the answerCustomDesignQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerCustomDesignQuestionsInputSchema = z.object({
  question: z.string().describe('The question the customer is asking about custom wood designs or project options.'),
});
export type AnswerCustomDesignQuestionsInput = z.infer<typeof AnswerCustomDesignQuestionsInputSchema>;

const AnswerCustomDesignQuestionsOutputSchema = z.object({
  answer: z.string().describe('The answer to the customer question.'),
});
export type AnswerCustomDesignQuestionsOutput = z.infer<typeof AnswerCustomDesignQuestionsOutputSchema>;

export async function answerCustomDesignQuestions(input: AnswerCustomDesignQuestionsInput): Promise<AnswerCustomDesignQuestionsOutput> {
  return answerCustomDesignQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerCustomDesignQuestionsPrompt',
  input: {schema: AnswerCustomDesignQuestionsInputSchema},
  output: {schema: AnswerCustomDesignQuestionsOutputSchema},
  prompt: `You are a customer service representative specializing in custom wood designs and project options.

  Answer the following question to the best of your ability, referencing general information about custom wood designs and projects to guide the customer.

  Question: {{{question}}}`,
});

const answerCustomDesignQuestionsFlow = ai.defineFlow(
  {
    name: 'answerCustomDesignQuestionsFlow',
    inputSchema: AnswerCustomDesignQuestionsInputSchema,
    outputSchema: AnswerCustomDesignQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
