
import React from 'react';
import { Transaction } from '../types';
import { TRANSACTION_TYPE_ICONS } from '../constants';

interface TransactionListProps {
  transactions: Transaction[];
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-1">
        <h3 className="font-bold text-slate-800">Recent Activity</h3>
        <button className="text-sm font-semibold text-indigo-600">See all</button>
      </div>
      <div className="space-y-3">
        {transactions.map((tx) => (
          <div key={tx.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-50 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                {TRANSACTION_TYPE_ICONS[tx.type]}
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">{tx.title}</p>
                <p className="text-xs text-slate-500">{new Date(tx.date).toLocaleDateString('pt-BR')}</p>
              </div>
            </div>
            <div className={`font-bold text-sm ${tx.amount > 0 ? 'text-green-500' : 'text-slate-800'}`}>
              {tx.amount > 0 ? '+' : ''}
              {tx.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
