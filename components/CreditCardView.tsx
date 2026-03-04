
import React, { useState } from 'react';
import { CreditCard, Shield, Lock, Unlock, Eye, EyeOff } from 'lucide-react';
import { Card } from '../types';

interface CreditCardViewProps {
  card: Card;
  onToggleBlock: (id: string) => void;
}

const CreditCardView: React.FC<CreditCardViewProps> = ({ card, onToggleBlock }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="space-y-4">
      <div className={`relative h-52 w-full rounded-3xl p-6 overflow-hidden transition-all duration-500 ${
        card.isBlocked ? 'grayscale bg-slate-800' : 'bg-gradient-to-br from-indigo-900 via-slate-900 to-black'
      }`}>
        {/* Chips and Logo */}
        <div className="flex justify-between items-start mb-10">
          <div className="w-12 h-9 bg-yellow-400/80 rounded-md shadow-inner"></div>
          <div className="flex gap-1 items-center">
            <div className="w-8 h-8 rounded-full bg-red-500 opacity-80"></div>
            <div className="w-8 h-8 rounded-full bg-yellow-500 opacity-80 -ml-4"></div>
          </div>
        </div>

        {/* Card Number */}
        <div className="mb-4">
          <p className="text-white/60 text-[10px] font-medium tracking-widest uppercase mb-1">Card Number</p>
          <p className="text-white text-xl tracking-widest font-mono">
            {showDetails ? card.number : `**** **** **** ${card.number.slice(-4)}`}
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-end">
          <div>
            <p className="text-white/60 text-[8px] uppercase tracking-wider">Card Holder</p>
            <p className="text-white text-sm font-semibold tracking-wider">{card.holder}</p>
          </div>
          <div className="text-right">
            <p className="text-white/60 text-[8px] uppercase tracking-wider">Expires</p>
            <p className="text-white text-sm font-semibold">{card.expiry}</p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
        >
          {showDetails ? <EyeOff size={16} /> : <Eye size={16} />}
          {showDetails ? 'Hide' : 'Show Details'}
        </button>
        <button 
          onClick={() => onToggleBlock(card.id)}
          className={`flex items-center justify-center gap-2 py-3 border rounded-2xl font-semibold text-sm transition-colors ${
            card.isBlocked 
              ? 'bg-green-50 border-green-200 text-green-600 hover:bg-green-100' 
              : 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
          }`}
        >
          {card.isBlocked ? <Unlock size={16} /> : <Lock size={16} />}
          {card.isBlocked ? 'Unlock' : 'Block Card'}
        </button>
      </div>

      <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-indigo-700">Monthly Limit</span>
          <span className="text-xs font-bold text-indigo-900">
            {((card.spent / card.limit) * 100).toFixed(0)}% used
          </span>
        </div>
        <div className="w-full h-2 bg-indigo-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-600 transition-all duration-1000" 
            style={{ width: `${(card.spent / card.limit) * 100}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-2 text-[10px] text-indigo-500 font-medium">
          <span>Spent: R$ {card.spent.toFixed(2)}</span>
          <span>Limit: R$ {card.limit.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default CreditCardView;
