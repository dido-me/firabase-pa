"use client";

import { useData } from '@/contexts/data-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { TransactionItem } from './transaction-item';
import { useMemo } from 'react';

export default function Dashboard() {
  const { transactions } = useData();

  const { currentBalance, monthlyIncome, monthlyExpenses, recentTransactions } = useMemo(() => {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const monthlyIncome = transactions
      .filter(tx => tx.type === 'income' && new Date(tx.date) >= firstDayOfMonth)
      .reduce((sum, tx) => sum + tx.amount, 0);

    const monthlyExpenses = transactions
      .filter(tx => tx.type === 'expense' && new Date(tx.date) >= firstDayOfMonth)
      .reduce((sum, tx) => sum + tx.amount, 0);

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0);
      
    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);
      
    const currentBalance = totalIncome - totalExpense;

    const recentTransactions = [...transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
      
    return { currentBalance, monthlyIncome, monthlyExpenses, recentTransactions };
  }, [transactions]);
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-muted-foreground">Saldo Actual</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{formatCurrency(currentBalance)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-green-500">Ingresos del Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{formatCurrency(monthlyIncome)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-red-500">Gastos del Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{formatCurrency(monthlyExpenses)}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transacciones Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentTransactions.length > 0 ? (
              recentTransactions.map(tx => <TransactionItem key={tx.id} transaction={tx} />)
            ) : (
              <p className="text-muted-foreground text-center py-4">No hay transacciones todavía.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
