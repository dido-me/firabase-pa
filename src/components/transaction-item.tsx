import type { Transaction } from '@/lib/types';
import { cn, formatCurrency } from '@/lib/utils';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { format } from 'date-fns';

interface TransactionItemProps {
  transaction: Transaction;
}

export function TransactionItem({ transaction: tx }: TransactionItemProps) {
  const isIncome = tx.type === 'income';
  const sign = isIncome ? '+' : '-';
  const color = isIncome ? 'text-green-500' : 'text-red-500';
  const Icon = isIncome ? ArrowUp : ArrowDown;
  const iconBg = isIncome ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900';

  return (
    <div className="flex items-center justify-between p-3 bg-card-foreground/5 dark:bg-card-foreground/10 rounded-md">
      <div className="flex items-center gap-4">
        <div className={cn("w-10 h-10 flex items-center justify-center rounded-full", iconBg)}>
          <Icon className={cn("h-5 w-5", color)} />
        </div>
        <div>
          <p className="font-semibold">{tx.description}</p>
          <p className="text-sm text-muted-foreground">
            {format(new Date(tx.date), 'dd MMM yyyy')} &bull; {tx.category}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className={cn("font-bold", color)}>{sign}{formatCurrency(tx.amount)}</p>
        <p className="text-sm text-muted-foreground">{tx.account}</p>
      </div>
    </div>
  );
}
