"use client";

import { useState, useMemo } from 'react';
import { useData } from '@/contexts/data-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TransactionItem } from './transaction-item';

export default function Transactions() {
  const { transactions } = useData();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(tx => tx.description.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, searchTerm]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Todas las Transacciones</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <Input 
            type="text" 
            placeholder="Buscar por descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <ScrollArea className="h-96">
          <div className="space-y-3 pr-4">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map(tx => <TransactionItem key={tx.id} transaction={tx} />)
            ) : (
              <p className="text-muted-foreground text-center py-4">No se encontraron transacciones.</p>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
