import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [role, setRole] = useState('admin'); // 'admin' or 'viewer'
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('tx_data');
    return saved ? JSON.parse(saved) : [
      { id: 1, date: '2023-10-01', amount: 2500, category: 'Salary', type: 'income' },
      { id: 2, date: '2023-10-02', amount: 120, category: 'Food', type: 'expense' },
      { id: 3, date: '2023-10-05', amount: 800, category: 'Rent', type: 'expense' },
      { id: 4, date: '2023-10-10', amount: 50, category: 'Transport', type: 'expense' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('tx_data', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx) => {
    if (role !== 'admin') return alert("Viewers cannot add transactions");
    setTransactions([...transactions, { ...tx, id: Date.now() }]);
  };

  const deleteTransaction = (id) => {
    if(role !== "admin"){
      alert("Viewers do not have permission to delete transactions.")
      return;
    }

    const updatedTransactions = transactions.filter(tx => tx.id !== id);
    setTransactions(updatedTransactions);
  }

  return (
    <FinanceContext.Provider value={{ transactions, setTransactions, role, setRole, addTransaction, deleteTransaction }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
