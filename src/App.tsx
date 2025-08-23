import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

function TestLanding() {
  const { isAuthenticated, user } = useAuth();
  
  return (
    <div className="min-h-screen bg-green-500 text-white p-8">
      <h1 className="text-4xl font-bold">TastyBite Restaurant!</h1>
      <p className="text-xl mt-4">Landing Page with Auth Working.</p>
      {isAuthenticated ? (
        <p className="mt-4">Welcome back, {user?.name}!</p>
      ) : (
        <p className="mt-4">Please log in to continue.</p>
      )}
    </div>
  );
}

function TestCustomer() {
  return (
    <div className="min-h-screen bg-purple-500 text-white p-8">
      <h1 className="text-4xl font-bold">Customer Portal</h1>
      <p className="text-xl mt-4">Customer area working!</p>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<TestLanding />} />
      <Route path="/customer" element={<TestCustomer />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}
