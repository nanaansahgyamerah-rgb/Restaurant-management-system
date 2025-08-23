import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function TestLanding() {
  return (
    <div className="min-h-screen bg-green-500 text-white p-8">
      <h1 className="text-4xl font-bold">Landing Page Working!</h1>
      <p className="text-xl mt-4">React Router is working.</p>
    </div>
  );
}

function TestCustomer() {
  return (
    <div className="min-h-screen bg-purple-500 text-white p-8">
      <h1 className="text-4xl font-bold">Customer Page Working!</h1>
      <p className="text-xl mt-4">Customer route is working.</p>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TestLanding />} />
        <Route path="/customer" element={<TestCustomer />} />
      </Routes>
    </Router>
  );
}
