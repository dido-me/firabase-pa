// Budget-suggestions.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing budget suggestions to users based on their past transaction data.
 *
 * - getBudgetSuggestions - An async function that takes transaction data as input and returns budget suggestions.
 * - BudgetSuggestionsInput - The input type for the getBudgetSuggestions function.
 * - BudgetSuggestionsOutput - The output type for the getBudgetSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TransactionSchema = z.object({
  type: z.enum(['income', 'expense']),
  amount: z.number(),
  date: z.string(),
  description: z.string(),
  category: z.string(),
  account: z.string(),
});

const BudgetSuggestionsInputSchema = z.object({
  transactions: z.array(TransactionSchema).describe('An array of the user historical transactions.'),
});
export type BudgetSuggestionsInput = z.infer<typeof BudgetSuggestionsInputSchema>;

const BudgetSuggestionsOutputSchema = z.record(z.string(), z.number()).describe('A map of categories and suggested budget limits.');
export type BudgetSuggestionsOutput = z.infer<typeof BudgetSuggestionsOutputSchema>;

export async function getBudgetSuggestions(input: BudgetSuggestionsInput): Promise<BudgetSuggestionsOutput> {
  return budgetSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'budgetSuggestionsPrompt',
  input: {schema: BudgetSuggestionsInputSchema},
  output: {schema: BudgetSuggestionsOutputSchema},
  prompt: `You are a personal finance advisor.

  Based on the user's past transactions, suggest a monthly budget for each category.

  Here are the user's transactions:
  {{#each transactions}}
  - {{date}} - {{type}} - {{amount}} - {{description}} - {{category}} - {{account}}
  {{/each}}

  Return a JSON object where the keys are the transaction categories and the values are suggested monthly spending limits for those categories. Consider the amounts of the past transactions when suggesting the limits.
  The amounts should be rounded to the nearest integer.
  `,
});

const budgetSuggestionsFlow = ai.defineFlow(
  {
    name: 'budgetSuggestionsFlow',
    inputSchema: BudgetSuggestionsInputSchema,
    outputSchema: BudgetSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
