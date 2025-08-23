import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Calendar } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export function Home() {
  const { addItem } = useCart();

  const featuredDishes = [
    {
      id: 'featured-1',
      name: 'Citrus Glazed Salmon',
      description: 'Fresh Atlantic salmon with citrus glaze, seasonal vegetables',
      price: 88,
      image: 'https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 'featured-2',
      name: 'Herb Crusted Ribeye',
      description: 'Premium ribeye with herb crust, truffle mashed potatoes',
      price: 128,
      image: 'https://images.pexels.com/photos/299347/pexels-photo-299347.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 'featured-3',
      name: 'Molten Chocolate Cake',
      description: 'Warm chocolate cake with vanilla ice cream',
      price: 40,
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ];

  const handleAddToCart = (dish: typeof featuredDishes[0]) => {
    addItem({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      description: dish.description
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Seasonal flavors, crafted with care
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                Experience exceptional flavors with our carefully crafted dishes, artisanal desserts, 
                and signature drinks. Dine in or order online for quick pickup and delivery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                <Link
                  to="/customer/menu"
                  className="inline-flex items-center justify-center bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-center"
                >
                  <Utensils className="w-5 h-5 mr-2" />
                  Browse Menu
                </Link>
                <Link
                  to="/customer/reservations"
                  className="inline-flex items-center justify-center border-2 border-blue-600 text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-blue-50 transition-colors font-medium text-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Reserve a Table
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Restaurant Interior"
                className="rounded-2xl shadow-2xl w-full h-[250px] sm:h-[300px] lg:h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-8 sm:mb-12 text-center">Featured Dishes</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredDishes.map((dish) => (
              <div key={dish.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-40 sm:h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{dish.name}</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4">{dish.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl sm:text-2xl font-bold text-blue-600">₵{dish.price}</span>
                    <button
                      onClick={() => handleAddToCart(dish)}
                      className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-8 sm:mb-12 text-center">Promotions</h2>
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">2-Course Lunch ₵72</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-6">Mon-Fri, 11:30am-2:30pm</p>
              <Link
                to="/customer/menu"
                className="inline-flex items-center bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm sm:text-base"
              >
                Order Now
              </Link>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Drinks & Bites 4-6pm</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-6">Half-price cocktails and small plates</p>
              <Link
                to="/customer/menu"
                className="inline-flex items-center border-2 border-blue-600 text-blue-600 px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm sm:text-base"
              >
                See Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
