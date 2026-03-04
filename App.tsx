import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';

// Layout
import AppLayout from './layout/AppLayout';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import Deposit from './pages/Deposit';
import PixArea from './pages/PixArea';
import BillPayment from './pages/BillPayment';
import Cards from './pages/Cards';
import Investments from './pages/Investments';
import Security from './pages/Security';
import Games from './pages/Games';
import ProfileSettings from './pages/ProfileSettings';
import TransactionHistory from './pages/TransactionHistory';
import Notifications from './pages/Notifications';
import StatementsAndTaxes from './pages/StatementsAndTaxes';
import ReferFriend from './pages/ReferFriend';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  // For development/demo purposes, you might want to uncomment this line to bypass login:
  // return <>{children}</>;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      }>
        <Route path="/dashboard" element={<Home />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/pix" element={<PixArea />} />
        <Route path="/pay" element={<BillPayment />} />
        <Route path="/investments" element={<Investments />} />
        <Route path="/security" element={<Security />} />
        <Route path="/games" element={<Games />} />
        <Route path="/profile" element={<ProfileSettings />} />
        <Route path="/history" element={<TransactionHistory />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/statements" element={<StatementsAndTaxes />} />
        <Route path="/refer" element={<ReferFriend />} />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
