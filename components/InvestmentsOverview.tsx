
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Info } from 'lucide-react';

const data = [
  { name: 'Mon', val: 4000 },
  { name: 'Tue', val: 3000 },
  { name: 'Wed', val: 2000 },
  { name: 'Thu', val: 2780 },
  { name: 'Fri', val: 1890 },
  { name: 'Sat', val: 2390 },
  { name: 'Sun', val: 3490 },
];

const InvestmentsOverview: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-slate-500 text-sm font-medium">Portfolio Value</h4>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">R$ 12.450,00</span>
              <span className="text-green-500 text-sm font-bold flex items-center">
                <TrendingUp size={14} className="mr-1" /> +4.2%
              </span>
            </div>
          </div>
          <button className="p-2 text-slate-400 hover:text-slate-600"><Info size={18} /></button>
        </div>
        
        <div className="h-48 w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="val" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorVal)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">CDB TI Bank</p>
          <p className="text-lg font-bold text-slate-900">R$ 8.500</p>
          <p className="text-[10px] text-green-500 font-bold">110% do CDI</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Nasdaq ETF</p>
          <p className="text-lg font-bold text-slate-900">R$ 3.950</p>
          <p className="text-[10px] text-red-500 font-bold">-1.2% today</p>
        </div>
      </div>
    </div>
  );
};

export default InvestmentsOverview;
