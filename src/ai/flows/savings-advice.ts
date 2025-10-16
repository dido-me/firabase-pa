'use server';

/**
 * @fileOverview Provides personalized savings advice based on spending patterns.
 *
 * - getSavingsAdvice - A function that returns savings advice based on transaction data.
 * - SavingsAdviceInput - The input type for the getSavingsAdvice function.
 * - SavingsAdviceOutput - The return type for the getSavingsAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SavingsAdviceInputSchema = z.object({
  transactions: z.array(
    z.object({
      type: z.enum(['income', 'expense']),
      amount: z.number(),
      category: z.string(),
      description: z.string(),
    })
  ).describe('An array of transactions, including type, amount, and category.'),
});
export type SavingsAdviceInput = z.infer<typeof SavingsAdviceInputSchema>;

const SavingsAdviceOutputSchema = z.object({
  advice: z.string().describe('Personalized advice on how to save money based on spending patterns.'),
});
export type SavingsAdviceOutput = z.infer<typeof SavingsAdviceOutputSchema>;

export async function getSavingsAdvice(input: SavingsAdviceInput): Promise<SavingsAdviceOutput> {
  return savingsAdviceFlow(input);
}

const savingsAdvicePrompt = ai.definePrompt({
  name: 'savingsAdvicePrompt',
  input: {schema: SavingsAdviceInputSchema},
  output: {schema: SavingsAdviceOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's spending patterns based on their transaction history and provide personalized advice on how to save money.

Transaction History:
{{#each transactions}}
- Type: {{type}}, Amount: {{amount}}, Category: {{category}}, Description: {{description}}
{{/each}}

Based on this transaction history, provide specific and actionable advice on how the user can save money. Focus on areas where they are spending the most and suggest ways to reduce those expenses. Be encouraging and supportive.
`,
});

const savingsAdviceFlow = ai.defineFlow(
  {
    name: 'savingsAdviceFlow',
    inputSchema: SavingsAdviceInputSchema,
    outputSchema: SavingsAdviceOutputSchema,
  },
  async input => {
    const {output} = await savingsAdvicePrompt(input);
    return output!;
  }
);
