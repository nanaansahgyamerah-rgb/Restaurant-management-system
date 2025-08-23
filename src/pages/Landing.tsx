import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Landing() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">TastyBite Restaurant</h1>
        <p className="text-xl mb-8">Welcome to our restaurant!</p>
        
        {isAuthenticated ? (
          <div>
            <p className="mb-4">Welcome back, {user?.name}!</p>
            {user?.role === 'admin' ? (
              <Link
                to="/admin/dashboard"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Admin Dashboard
              </Link>
            ) : (
              <Link
                to="/customer"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Go to Restaurant
              </Link>
            )}
          </div>
        ) : (
          <div className="space-x-4">
            <Link
              to="/login"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
