import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Calendar, ShoppingCart, Truck, Star, Users, Clock, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Landing() {
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: ShoppingCart,
      title: 'Online Ordering',
      description: 'Order your favorite dishes online with easy pickup and delivery options'
    },
    {
      icon: Calendar,
      title: 'Table Reservations',
      description: 'Book your table in advance and enjoy a seamless dining experience'
    },
    {
      icon: Clock,
      title: 'Easy Checkout',
      description: 'Quick and secure payment process with multiple payment options'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Get your food delivered hot and fresh to your doorstep'
    }
  ];

  const popularDishes = [
    {
      id: 1,
      name: 'Classic Burger',
      price: '₵45',
      image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      price: '₵65',
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 3,
      name: 'Green Salad',
      price: '₵35',
      image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      image: 'https://images.pexels.com/photos/3771832/pexels-photo-3771832.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      quote: 'Amazing food and excellent service! The online ordering system is so convenient.'
    },
    {
      name: 'Michael Chen',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      quote: 'Best restaurant in town! Love the easy reservation system and quick delivery.'
    },
    {
      name: 'Emily Davis',
      image: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      quote: 'Fresh ingredients, great taste, and the staff is always friendly and professional.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-semibold text-gray-900">TastyBite</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-blue-600 font-medium">Home</Link>
              <Link to="/customer/menu" className="text-gray-700 hover:text-blue-600">Menu</Link>
              <Link to="/customer/reservations" className="text-gray-700 hover:text-blue-600">Reservations</Link>
              <Link to="/customer/about" className="text-gray-700 hover:text-blue-600">About Us</Link>
              <Link to="/customer/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
            </div>

            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">Welcome, {user?.name}!</span>
                  {user?.role === 'admin' ? (
                    <Link
                      to="/admin/dashboard"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Admin Dashboard
                    </Link>
                  ) : (
                    <Link
                      to="/customer"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Go to Restaurant
                    </Link>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-blue-600 font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Delicious Meals, Easy Reservations, Fast Orders
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experience exceptional dining with our carefully crafted dishes, seamless online ordering, 
                and convenient table reservations. Quality food delivered fast to your table or door.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/customer/menu"
                  className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Order Now
                </Link>
                <Link
                  to="/customer/menu"
                  className="inline-flex items-center justify-center border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors font-medium text-lg"
                >
                  <Utensils className="w-5 h-5 mr-2" />
                  View All Menus
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Delicious Food"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Everything you need</h2>
            <p className="text-xl text-gray-600">Complete restaurant experience at your fingertips</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Popular Dishes</h2>
            <p className="text-xl text-gray-600">Our customers' favorite selections</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {popularDishes.map((dish) => (
              <div key={dish.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{dish.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">{dish.price}</span>
                    <Link
                      to="/customer/menu"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Order Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/customer/menu"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Restaurant Interior"
                className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">About Our Restaurant</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Since 2012, TastyBite has been serving exceptional cuisine with locally sourced ingredients 
                and seasonal menus. Our commitment to quality, sustainability, and outstanding service has 
                made us a beloved destination for food lovers.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                From intimate dinners to large celebrations, we provide an unforgettable dining experience 
                with our carefully crafted dishes and warm hospitality.
              </p>
              <Link
                to="/customer/about"
                className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What Customers Say</h2>
            <p className="text-xl text-gray-600">Real reviews from our valued guests</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Get In Touch</h3>
              <div className="space-y-2 text-gray-300">
                <p>Email: hello@tastybite.com</p>
                <p>Phone: (555) 123-4567</p>
                <p>Address: 456 Flavor Street, Cityville</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Quick Access</h3>
              <div className="grid grid-cols-2 gap-2 text-gray-300">
                <Link to="/customer/about" className="hover:text-white">Careers</Link>
                <Link to="/customer/about" className="hover:text-white">Our Team</Link>
                <Link to="/customer/contact" className="hover:text-white">Blog</Link>
                <Link to="/customer/contact" className="hover:text-white">FAQs</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="font-semibold">TastyBite</span>
            </div>
            <div className="text-gray-400 text-sm">
              <span>© 2025 TastyBite. All rights reserved.</span>
              <Link to="#" className="ml-4 hover:text-white">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}