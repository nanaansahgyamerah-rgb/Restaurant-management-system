import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const teamMembers = [
    {
      name: 'Ava Martinez',
      title: 'Executive Chef',
      image: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Noah Kim',
      title: 'General Manager',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Maya Patel',
      title: 'Sommelier',
      image: 'https://images.pexels.com/photos/3771832/pexels-photo-3771832.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  const values = [
    {
      title: 'Hospitality First',
      description: 'Warm, attentive service for every guest, every time.'
    },
    {
      title: 'Sustainable Sourcing',
      description: 'We partner with nearby farms and fisheries for peak freshness.'
    },
    {
      title: 'Seasonal Menus',
      description: 'Dishes evolve with the seasons to showcase the best ingredients.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">Our Story</h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Locally sourced, seasonally inspired since 2012. Crafted with passion for our community.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-white p-4 rounded-lg shadow-md text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">12+ yrs</div>
                  <div className="text-sm text-gray-600">Serving Cityville</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">4.8⭐</div>
                  <div className="text-sm text-gray-600">2,400+ reviews</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">85%</div>
                  <div className="text-sm text-gray-600">Local suppliers</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Restaurant at Night"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Values */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">What We Believe</h2>
            <div className="space-y-8">
              {values.map((value, index) => (
                <div key={index} className="border-l-4 border-blue-600 pl-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team & Location */}
          <div className="space-y-12">
            {/* Team */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Meet the Team</h2>
              <div className="grid sm:grid-cols-3 gap-6">
                {teamMembers.map((member, index) => (
                  <div key={index} className="text-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-gray-600 text-sm">{member.title}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-3xl font-bold text-gray-900">Visit Us</h2>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Open today
                </span>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/7130498/pexels-photo-7130498.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop"
                  alt="Restaurant Location Map"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <p className="text-lg font-semibold text-gray-900 mb-2">456 Flavor Street, Cityville</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-6">
                    <span>🌿 Garden seating</span>
                    <span>🥂 Private dining room</span>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Link
                      to="/menu"
                      className="text-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      View Menu
                    </Link>
                    <Link
                      to="/reservations"
                      className="text-center border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                    >
                      Make a Reservation
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}