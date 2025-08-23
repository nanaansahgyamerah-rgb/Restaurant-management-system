import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export function Home() {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: 'test-1',
      name: 'Test Dish',
      price: 50,
      image: 'https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      description: 'A test dish'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Customer Home</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">Browse Menu</h2>
            <p className="text-gray-600 mb-4">Check out our delicious dishes</p>
            <Link
              to="/customer/menu"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              View Menu
            </Link>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">Reserve Table</h2>
            <p className="text-gray-600 mb-4">Book a table for dining</p>
            <Link
              to="/customer/reservations"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Make Reservation
            </Link>
          </div>
        </div>
        
        <div className="mt-8 bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Test Cart</h2>
          <button
            onClick={handleAddToCart}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
          >
            Add Test Item to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
