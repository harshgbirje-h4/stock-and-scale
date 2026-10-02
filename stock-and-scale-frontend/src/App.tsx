import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/auth/Login';
import ProtectedRoute from './components/auth/ProtectedRoute';

import Marketplace from './pages/marketplace/Marketplace';
import ListingDetails from './pages/marketplace/ListingDetails';
import ContractView from './pages/shared/ContractView';

import FarmerDashboard from './pages/farmer/FarmerDashboard';
import FarmerProduce from './pages/farmer/FarmerProduce';
import FarmerTransactions from './pages/farmer/FarmerTransactions';

import ReviewerDashboard from './pages/reviewer/ReviewerDashboard';
import ReviewerFarmers from './pages/reviewer/ReviewerFarmers';
import NewListingWizard from './pages/reviewer/NewListingWizard';
import ReviewerListings from './pages/reviewer/ReviewerListings';

import BuyerDashboard from './pages/buyer/BuyerDashboard';
import MyBids from './pages/buyer/MyBids';
import BuyerOrders from './pages/buyer/BuyerOrders';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminTrades from './pages/admin/AdminTrades';
import AdminOrders from './pages/admin/AdminOrders';
import AuditQueue from './pages/admin/AuditQueue';
import LedgerVerification from './pages/admin/LedgerVerification';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background font-sans text-foreground">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />

          {/* Public marketplace */}
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/listing/:id" element={<ListingDetails />} />
          <Route path="/contract/:transactionId" element={<ContractView />} />

          {/* Farmer */}
          <Route path="/farmer/dashboard" element={<ProtectedRoute role="FARMER"><FarmerDashboard /></ProtectedRoute>} />
          <Route path="/farmer/produce" element={<ProtectedRoute role="FARMER"><FarmerProduce /></ProtectedRoute>} />
          <Route path="/farmer/transactions" element={<ProtectedRoute role="FARMER"><FarmerTransactions /></ProtectedRoute>} />

          {/* Reviewer */}
          <Route path="/reviewer/dashboard" element={<ProtectedRoute role="REVIEWER"><ReviewerDashboard /></ProtectedRoute>} />
          <Route path="/reviewer/farmers" element={<ProtectedRoute role="REVIEWER"><ReviewerFarmers /></ProtectedRoute>} />
          <Route path="/reviewer/new-listing" element={<ProtectedRoute role="REVIEWER"><NewListingWizard /></ProtectedRoute>} />
          <Route path="/reviewer/listings" element={<ProtectedRoute role="REVIEWER"><ReviewerListings /></ProtectedRoute>} />

          {/* Buyer / Mill */}
          <Route path="/buyer/dashboard" element={<ProtectedRoute role="BUYER"><BuyerDashboard /></ProtectedRoute>} />
          <Route path="/buyer/my-bids" element={<ProtectedRoute role="BUYER"><MyBids /></ProtectedRoute>} />
          <Route path="/buyer/orders" element={<ProtectedRoute role="BUYER"><BuyerOrders /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin/dashboard" element={<ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/audit-queue" element={<ProtectedRoute role="ADMIN"><AuditQueue /></ProtectedRoute>} />
          <Route path="/admin/trades" element={<ProtectedRoute role="ADMIN"><AdminTrades /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute role="ADMIN"><AdminOrders /></ProtectedRoute>} />
          <Route path="/admin/ledger" element={<ProtectedRoute role="ADMIN"><LedgerVerification /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute role="ADMIN"><AdminUsers /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
