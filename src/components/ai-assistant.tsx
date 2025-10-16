"use client";

import { useState } from 'react';
import { useData } from '@/contexts/data-context';
import { getSavingsAdvice, getBudgetSuggestions } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { formatCurrency } from '@/lib/utils';
import { Lightbulb, PiggyBank } from 'lucide-react';

export default function AiAssistant() {
  const { transactions } = useData();
  const { toast } = useToast();
  
  const [savingsAdvice, setSavingsAdvice] = useState('');
  const [isAdviceLoading, setIsAdviceLoading] = useState(false);

  const [budgetSuggestions, setBudgetSuggestions] = useState<Record<string, number> | null>(null);
  const [isBudgetLoading, setIsBudgetLoading] = useState(false);

  const handleGetSavingsAdvice = async () => {
    if (transactions.filter(t => t.type === 'expense').length < 3) {
      toast({
        title: "Datos insuficientes",
        description: "Necesitas al menos 3 gastos para obtener consejos.",
        variant: "destructive",
      });
      return;
    }
    setIsAdviceLoading(true);
    const { advice, error } = await getSavingsAdvice(transactions);
    setIsAdviceLoading(false);
    if (error) {
      toast({
        title: "Error de AI",
        description: error,
        variant: "destructive",
      });
    } else if(advice) {
      setSavingsAdvice(advice);
    }
  };

  const handleGetBudgetSuggestions = async () => {
    if (transactions.filter(t => t.type === 'expense').length < 3) {
      toast({
        title: "Datos insuficientes",
        description: "Necesitas al menos 3 gastos para generar sugerencias.",
        variant: "destructive",
      });
      return;
    }
    setIsBudgetLoading(true);
    const { suggestions, error } = await getBudgetSuggestions(transactions);
    setIsBudgetLoading(false);
    if (error) {
      toast({
        title: "Error de AI",
        description: error,
        variant: "destructive",
      });
    } else if(suggestions) {
      setBudgetSuggestions(suggestions);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-primary" />
            <CardTitle>Consejos para Ahorrar</CardTitle>
          </div>
          <CardDescription>Obtén consejos personalizados de nuestra AI para mejorar tus hábitos de ahorro.</CardDescription>
        </CardHeader>
        <CardContent>
          {isAdviceLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : savingsAdvice ? (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <p>{savingsAdvice}</p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Genera consejos basados en tus gastos.</p>
          )}
          <Button onClick={handleGetSavingsAdvice} disabled={isAdviceLoading} className="mt-4">
            Obtener Consejos
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <PiggyBank className="h-6 w-6 text-primary" />
            <CardTitle>Sugerencias de Presupuesto</CardTitle>
          </div>
          <CardDescription>Deja que la AI analice tus gastos y te sugiera un presupuesto mensual.</CardDescription>
        </CardHeader>
        <CardContent>
          {isBudgetLoading ? (
             <div className="space-y-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          ) : budgetSuggestions ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Categoría</TableHead>
                  <TableHead className="text-right">Límite Sugerido</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Object.entries(budgetSuggestions).map(([category, limit]) => (
                  <TableRow key={category}>
                    <TableCell className="font-medium">{category}</TableCell>
                    <TableCell className="text-right">{formatCurrency(limit)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
             <p className="text-sm text-muted-foreground">Genera un presupuesto basado en tu historial.</p>
          )}
          <Button onClick={handleGetBudgetSuggestions} disabled={isBudgetLoading} className="mt-4">
            Generar Presupuesto
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
