
export enum TransactionType {
  PIX = 'PIX',
  TED = 'TED',
  BILL = 'BILL',
  DEPOSIT = 'DEPOSIT',
  CARD = 'CARD',
  LOAN = 'LOAN',
  CRYPTO = 'CRYPTO'
}

export interface CryptoInvestment {
  symbol: string;
  name: string;
  shares: number;
  averagePrice: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  cpf: string;
  phone: string;
  password?: string;
  balance: number;
  accountNumber: string;
}

export enum TransactionStatus {
  COMPLETED = 'Completed',
  PENDING = 'Pending',
  FAILED = 'Failed'
}

export interface Transaction {
  id: string;
  type: TransactionType;
  title: string;
  amount: number;
  date: string;
  status: TransactionStatus;
  category: 'Food' | 'Transport' | 'Services' | 'Income' | 'Leisure' | 'Health';
}

export interface Card {
  id: string;
  number: string;
  expiry: string;
  cvv: string;
  holder: string;
  limit: number;
  spent: number;
  isBlocked: boolean;
  type: 'CREDIT' | 'DEBIT' | 'VIRTUAL';
}

export interface Investment {
  name: string;
  amount: number;
  change: number;
  type: string;
}

export interface UserAccount {
  name: string;
  balance: number;
  savings: number;
  creditScore: number;
  tier: 'Gold' | 'Platinum' | 'Infinite';
}
