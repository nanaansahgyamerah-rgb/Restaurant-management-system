import React from 'react';
import { Outlet } from 'react-router-dom';

export default function CustomerLayout() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-blue-600 text-white p-4">
        <h1 className="text-xl font-bold">TastyBite Customer Portal</h1>
      </nav>
      <main className="p-8">
        <Outlet />
      </main>
    </div>
  );
}
