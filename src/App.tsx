import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

// Test if Landing component works
function TestLanding() {
  try {
    // Import and use Landing component inline to see if it renders
    const Landing = require('./pages/Landing').default;
    return <Landing />;
  } catch (error) {
    return (
      <div className="min-h-screen bg-red-500 text-white p-8">
        <h1 className="text-4xl font-bold">Landing Component Error!</h1>
        <p className="text-xl mt-4">Error: {String(error)}</p>
      </div>
    );
  }
}

function TestWorking() {
  return (
    <div className="min-h-screen bg-blue-500 text-white p-8">
      <h1 className="text-4xl font-bold">This Route Works!</h1>
      <p className="text-xl mt-4">This is a test route that definitely works.</p>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<TestLanding />} />
          <Route path="/test" element={<TestWorking />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
