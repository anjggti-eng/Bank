
import React, { useState } from 'react';
import { Eye, EyeOff, Plus, ArrowUpCircle, QrCode } from 'lucide-react';

interface BalanceCardProps {
  balance: number;
  onPixClick: () => void;
  onDepositClick: () => void;
  onPayClick: () => void;
}

const BalanceCard: React.FC<BalanceCardProps> = ({ balance, onPixClick, onDepositClick, onPayClick }) => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="gradient-bg rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-indigo-100 text-sm font-medium mb-1">Saldo Disponível</p>
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-bold">
              {isVisible ? `R$ ${balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : '••••••••'}
            </h2>
            <button
              onClick={() => setIsVisible(!isVisible)}
              className="p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              {isVisible ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>
        <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
          MEMBRO PLATINUM
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <button
          onClick={onPixClick}
          className="flex flex-col items-center gap-2 bg-white/10 hover:bg-white/20 py-3 rounded-2xl transition-all"
        >
          <div className="p-2 bg-white/20 rounded-full"><QrCode size={20} /></div>
          <span className="text-xs font-medium">PIX</span>
        </button>
        <button
          onClick={onPayClick}
          className="flex flex-col items-center gap-2 bg-white/10 hover:bg-white/20 py-3 rounded-2xl transition-all"
        >
          <div className="p-2 bg-white/20 rounded-full"><Plus size={20} /></div>
          <span className="text-xs font-medium">Pagar</span>
        </button>
        <button
          onClick={onDepositClick}
          className="flex flex-col items-center gap-2 bg-white/10 hover:bg-white/20 py-3 rounded-2xl transition-all"
        >
          <div className="p-2 bg-white/20 rounded-full"><ArrowUpCircle size={20} /></div>
          <span className="text-xs font-medium">Depositar</span>
        </button>
      </div>

      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
    </div>
  );
};

export default BalanceCard;
