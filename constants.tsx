
import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard, 
  Wallet, 
  PieChart, 
  Smartphone, 
  Zap, 
  ShoppingCart, 
  Car, 
  Heart, 
  Briefcase 
} from 'lucide-react';
import { Transaction, TransactionType, TransactionStatus, Card } from './types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    type: TransactionType.PIX,
    title: 'Pix received: Maria Silva',
    amount: 1500.00,
    date: '2023-10-25T14:30:00Z',
    status: TransactionStatus.COMPLETED,
    category: 'Income'
  },
  {
    id: '2',
    type: TransactionType.CARD,
    title: 'Supermarket Star',
    amount: -342.50,
    date: '2023-10-25T10:15:00Z',
    status: TransactionStatus.COMPLETED,
    category: 'Food'
  },
  {
    id: '3',
    type: TransactionType.BILL,
    title: 'Electricity Bill',
    amount: -125.80,
    date: '2023-10-24T09:00:00Z',
    status: TransactionStatus.COMPLETED,
    category: 'Services'
  },
  {
    id: '4',
    type: TransactionType.PIX,
    title: 'Uber Ride',
    amount: -22.90,
    date: '2023-10-23T22:45:00Z',
    status: TransactionStatus.COMPLETED,
    category: 'Transport'
  },
  {
    id: '5',
    type: TransactionType.DEPOSIT,
    title: 'Cash Deposit',
    amount: 500.00,
    date: '2023-10-22T11:00:00Z',
    status: TransactionStatus.COMPLETED,
    category: 'Income'
  }
];

export const MOCK_CARDS: Card[] = [
  {
    id: 'c1',
    number: '**** **** **** 4589',
    expiry: '08/28',
    cvv: '123',
    holder: 'JOHN DOE',
    limit: 5000,
    spent: 1250.40,
    isBlocked: false,
    type: 'CREDIT'
  },
  {
    id: 'c2',
    number: '**** **** **** 1122',
    expiry: '12/25',
    cvv: '999',
    holder: 'JOHN DOE',
    limit: 2000,
    spent: 0,
    isBlocked: false,
    type: 'VIRTUAL'
  }
];

export const CATEGORY_ICONS = {
  Food: <ShoppingCart className="w-5 h-5" />,
  Transport: <Car className="w-5 h-5" />,
  Services: <Briefcase className="w-5 h-5" />,
  Income: <ArrowDownLeft className="w-5 h-5 text-green-500" />,
  Leisure: <Smartphone className="w-5 h-5" />,
  Health: <Heart className="w-5 h-5" />
};

export const TRANSACTION_TYPE_ICONS = {
  [TransactionType.PIX]: <Zap className="w-5 h-5 text-purple-600" />,
  [TransactionType.TED]: <ArrowUpRight className="w-5 h-5 text-blue-600" />,
  [TransactionType.BILL]: <Wallet className="w-5 h-5 text-orange-600" />,
  [TransactionType.DEPOSIT]: <ArrowDownLeft className="w-5 h-5 text-green-600" />,
  [TransactionType.CARD]: <CreditCard className="w-5 h-5 text-indigo-600" />,
  [TransactionType.LOAN]: <PieChart className="w-5 h-5 text-red-600" />,
};
