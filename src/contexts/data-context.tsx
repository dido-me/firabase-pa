"use client";

import React, { createContext, useContext, useState } from 'react';
import type { Transaction, Categories } from '@/lib/types';
import useLocalStorage from '@/hooks/use-local-storage';

const initialCategories: Categories = {
  income: ['Sueldo', 'Bonos', 'Ingresos del Negocio', 'Otros'],
  expense: ['Alimentación', 'Transporte', 'Vivienda', 'Ocio', 'Facturas', 'Salud', 'Otros']
};
const initialAccounts: string[] = ['Cuenta Bancaria', 'Efectivo', 'Tarjeta de Crédito'];

interface DataContextProps {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  categories: Categories;
  accounts: string[];
}

const DataContext = createContext<DataContextProps | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions_anyela', []);
  const [categories] = useLocalStorage<Categories>('categories_anyela', initialCategories);
  const [accounts] = useLocalStorage<string[]>('accounts_anyela', initialAccounts);
  
  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transaction, id: Date.now().toString() };
    setTransactions([...transactions, newTransaction]);
  };

  return (
    <DataContext.Provider value={{ transactions, addTransaction, categories, accounts }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
