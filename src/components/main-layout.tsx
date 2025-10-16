"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, PieChart, ArrowRightLeft, BarChart3, Bot } from 'lucide-react';
import Dashboard from '@/components/dashboard';
import Transactions from '@/components/transactions';
import Reports from '@/components/reports';
import AiAssistant from '@/components/ai-assistant';
import { AddTransactionDialog } from '@/components/add-transaction-dialog';

export function MainLayout() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <header className="text-center my-6">
        <h1 className="text-4xl font-bold text-primary">ANYELA</h1>
        <p className="text-muted-foreground">Tu Asistente de Finanzas Personales</p>
      </header>

      <main>
        <Tabs defaultValue="dashboard">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="dashboard"><PieChart className="mr-2 h-4 w-4" />Dashboard</TabsTrigger>
            <TabsTrigger value="transactions"><ArrowRightLeft className="mr-2 h-4 w-4" />Transacciones</TabsTrigger>
            <TabsTrigger value="reports"><BarChart3 className="mr-2 h-4 w-4" />Reportes</TabsTrigger>
            <TabsTrigger value="ai-assistant"><Bot className="mr-2 h-4 w-4" />Asistente AI</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard />
          </TabsContent>
          <TabsContent value="transactions">
            <Transactions />
          </TabsContent>
          <TabsContent value="reports">
            <Reports />
          </TabsContent>
          <TabsContent value="ai-assistant">
            <AiAssistant />
          </TabsContent>
        </Tabs>
      </main>

      <AddTransactionDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />

      <Button
        onClick={() => setIsDialogOpen(true)}
        className="fixed bottom-6 right-6 rounded-full w-16 h-16 shadow-lg hover:scale-110 transition-transform"
      >
        <Plus className="h-8 w-8" />
      </Button>
    </div>
  );
}
