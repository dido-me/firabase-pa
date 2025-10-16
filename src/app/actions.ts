'use server';

import { getSavingsAdvice as getSavingsAdviceFlow } from '@/ai/flows/savings-advice';
import { getBudgetSuggestions as getBudgetSuggestionsFlow } from '@/ai/flows/budget-suggestions';
import type { Transaction } from '@/lib/types';

type AiTransaction = Omit<Transaction, 'id' | 'date' | 'account'>;

export async function getSavingsAdvice(transactions: AiTransaction[]) {
    try {
        const result = await getSavingsAdviceFlow({ transactions });
        return { advice: result.advice };
    } catch (error) {
        console.error(error);
        return { error: 'Failed to get savings advice.' };
    }
}

export async function getBudgetSuggestions(transactions: Transaction[]) {
    try {
        const result = await getBudgetSuggestionsFlow({ transactions });
        return { suggestions: result };
    } catch (error) {
        console.error(error);
        return { error: 'Failed to get budget suggestions.' };
    }
}
