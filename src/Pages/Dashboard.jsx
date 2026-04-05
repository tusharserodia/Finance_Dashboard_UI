import React, { useState } from 'react';

import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Wallet, ArrowUpCircle, ArrowDownCircle, ShieldCheck, Eye, Search, Plus } from 'lucide-react';
import { useFinance } from '../Context/FinanceProvider';
import { MdDeleteOutline } from 'react-icons/md';

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'];

const Dashboard = () => {
  const { transactions, role, setRole, addTransaction, deleteTransaction } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Calculations (Logic for Insights & Summary)
  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expenses;

  const categoryData = Object.values(transactions.reduce((acc, t) => {
    if (t.type === 'expense') {
      acc[t.category] = { name: t.category, value: (acc[t.category]?.value || 0) + t.amount };  
    }
    return acc;
  }, {}));

  const highestExpense = categoryData.sort((a, b) => b.value - a.value)[0]?.name || 'N/A';

  const handleDelete = (id) => {
    deleteTransaction(id);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans text-gray-900">
      {/* HEADER & ROLE SWITCHER */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold">Finance Dashboard</h1>
          <p className="text-gray-500 text-sm">Welcome back, {role === 'admin' ? 'Administrator' : 'Viewer'}</p>
        </div>
        <div className="flex items-center bg-white border rounded-lg p-1 shadow-sm">
          <button 
            onClick={() => setRole('admin')}
            className={`flex items-center px-4 py-2 rounded-md transition ${role === 'admin' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
          >
            <ShieldCheck size={18} className="mr-2"/> Admin
          </button>
          <button 
            onClick={() => setRole('viewer')}
            className={`flex items-center px-4 py-2 rounded-md transition ${role === 'viewer' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
          >
            <Eye size={18} className="mr-2"/> Viewer
          </button>
        </div>
      </header>

      {/* 1. SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div><p className="text-gray-500 text-sm">Total Balance</p><h2 className="text-3xl font-bold">${balance.toLocaleString()}</h2></div>
          <Wallet className="text-blue-500" size={32} />
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div><p className="text-gray-500 text-sm">Income</p><h2 className="text-3xl font-bold text-green-600">${income.toLocaleString()}</h2></div>
          <ArrowUpCircle className="text-green-500" size={32} />
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div><p className="text-gray-500 text-sm">Expenses</p><h2 className="text-3xl font-bold text-red-600">${expenses.toLocaleString()}</h2></div>
          <ArrowDownCircle className="text-red-500" size={32} />
        </div>
      </div>

      {/* 2. VISUALIZATIONS & INSIGHTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold mb-4 text-gray-700">Spending Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {categoryData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800"><strong>Insight:</strong> Your highest spending is on <span className="font-bold">{highestExpense}</span>.</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold mb-4 text-gray-700">Balance Trend</h3>
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
              <LineChart data={transactions}>
                <XAxis dataKey="date" hide />
                <YAxis hide />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 3. TRANSACTION SECTION */}
      <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center flex-wrap gap-4">
          <h3 className="font-semibold text-gray-700">Recent Transactions</h3>
          <div className="flex gap-4 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {role === 'admin' && (
              <button 
                onClick={() => addTransaction({ date: '2023-10-15', amount: 100, category: 'Misc', type: 'expense' })}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center hover:bg-blue-700 transition"
              >
                <Plus size={16} className="mr-1" /> Add
              </button>
            )}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
              <tr>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium text-right">Amount</th>
                <th className='px-6 py-4 font-medium text-right'>Delete</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {transactions.filter(t => t.category.toLowerCase().includes(searchTerm.toLowerCase())).map(tx => (
                <tr key={tx.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm">{tx.date}</td>
                  <td className="px-6 py-4 font-medium">{tx.category}</td>
                  <td className="px-6 py-4 capitalize">
                    <span className={`px-2 py-1 rounded text-xs ${tx.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right font-semibold ${tx.type === 'income' ? 'text-green-600' : 'text-gray-900'}`}>
                    {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                  </td>
                  <td className='px-6 py-4 text-right flex justify-end' onClick={()=>handleDelete(tx.id)}><MdDeleteOutline size = {22} /></td>
                </tr>

              ))}
              {transactions.length === 0 && (
                <tr><td colSpan="5" className="text-center py-10 text-gray-500">No data available.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};


export default Dashboard;