
import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './AppContext';
import { Navbar, CartDrawer, ScrollToTop, ToastContainer, Login } from './LayoutComponents';

// --- LAZY LOADED MODULES ---
// This ensures that heavy admin components (like charts) are not loaded for pharmacy users
const AdminViews = lazy(() => import('./AdminViews').then(module => ({ default: AdminViewsWrapper })));
const PharmaViews = lazy(() => import('./PharmaViews').then(module => ({ default: PharmaViewsWrapper })));

// Helper wrappers to handle named exports from lazy modules easier if needed, 
// or just to group routes. here we do a trick to load specific components from the chunks.

// We need to import specific components from the chunk, but lazy only supports default exports easily or this pattern:
const AdminDashboard = lazy(() => import('./AdminViews').then(module => ({ default: module.AdminDashboard })));
const AdminInventory = lazy(() => import('./AdminViews').then(module => ({ default: module.AdminInventory })));
const AdminOrders = lazy(() => import('./AdminViews').then(module => ({ default: module.AdminOrders })));
const AdminCustomers = lazy(() => import('./AdminViews').then(module => ({ default: module.AdminCustomers })));
const AdminPromotions = lazy(() => import('./AdminViews').then(module => ({ default: module.AdminPromotions })));

const Catalog = lazy(() => import('./PharmaViews').then(module => ({ default: module.Catalog })));
const Cart = lazy(() => import('./PharmaViews').then(module => ({ default: module.Cart })));
const Orders = lazy(() => import('./PharmaViews').then(module => ({ default: module.Orders })));
const QuickOrder = lazy(() => import('./PharmaViews').then(module => ({ default: module.QuickOrder })));
const ResourcesHub = lazy(() => import('./PharmaViews').then(module => ({ default: module.ResourcesHub })));
const Financials = lazy(() => import('./PharmaViews').then(module => ({ default: module.Financials })));
const Quotes = lazy(() => import('./PharmaViews').then(module => ({ default: module.Quotes })));

// --- LOADING SPINNER ---
const Loading = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-secondary-200 border-t-secondary-600 rounded-full animate-spin"></div>
      <p className="text-secondary-600 font-bold animate-pulse">Cargando K-Beauty Farma...</p>
    </div>
  </div>
);

// Wrappers needed for Typescript lazy load if we used the chunk approach, 
// but we used direct component lazy load above which is cleaner.
const AdminViewsWrapper = () => <></>;
const PharmaViewsWrapper = () => <></>;

const ProtectedRoute = ({ children, allowedRole }: { children?: React.ReactNode, allowedRole?: 'ADMIN' | 'PHARMACY' }) => {
  const { user } = useAppContext();
  
  if (!user) return <Navigate to="/" replace />;
  if (allowedRole && user.role !== allowedRole) return <Navigate to="/" replace />;

  return <>{children}</>;
};

const AppContent = () => {
  const { user } = useAppContext();

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <CartDrawer />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={!user ? <Login /> : <Navigate to={user.role === 'ADMIN' ? '/admin' : '/catalog'} />} />
          
          {/* Pharmacy Routes */}
          <Route path="/catalog" element={<ProtectedRoute allowedRole="PHARMACY"><Catalog /></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute allowedRole="PHARMACY"><Cart /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute allowedRole="PHARMACY"><Orders /></ProtectedRoute>} />
          <Route path="/quick-order" element={<ProtectedRoute allowedRole="PHARMACY"><QuickOrder /></ProtectedRoute>} />
          <Route path="/resources" element={<ProtectedRoute allowedRole="PHARMACY"><ResourcesHub /></ProtectedRoute>} />
          <Route path="/financials" element={<ProtectedRoute allowedRole="PHARMACY"><Financials /></ProtectedRoute>} />
          <Route path="/quotes" element={<ProtectedRoute allowedRole="PHARMACY"><Quotes /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRole="ADMIN"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/inventory" element={<ProtectedRoute allowedRole="ADMIN"><AdminInventory /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute allowedRole="ADMIN"><AdminOrders /></ProtectedRoute>} />
          <Route path="/admin/customers" element={<ProtectedRoute allowedRole="ADMIN"><AdminCustomers /></ProtectedRoute>} />
          <Route path="/admin/promotions" element={<ProtectedRoute allowedRole="ADMIN"><AdminPromotions /></ProtectedRoute>} />
        </Routes>
      </Suspense>
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppProvider>
        <ToastContainer />
        <AppContent />
      </AppProvider>
    </Router>
  );
};

export default App;
