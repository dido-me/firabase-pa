export type Transaction = {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  date: string; // YYYY-MM-DD
  description: string;
  category: string;
  account: string;
};

export type Categories = {
  income: string[];
  expense: string[];
};
