import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Landing from './pages/Landing';

function TestRoute() {
  return (
    <div className="min-h-screen bg-purple-500 text-white p-8">
      <h1 className="text-4xl font-bold">Test Route</h1>
      <p className="text-xl mt-4">This is a test route that works.</p>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/test" element={<TestRoute />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <AppRoutes />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
