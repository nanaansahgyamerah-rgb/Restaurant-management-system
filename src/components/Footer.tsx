import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
          <Link to="/customer" className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-lg sm:text-xl font-semibold">TastyBite</span>
          </Link>
          
          <div className="text-center md:text-left">
            <p className="text-gray-300 text-sm sm:text-base">Open daily 11am – 10pm</p>
          </div>
          
          <div className="text-center md:text-right mt-4 md:mt-0">
            <p className="text-gray-300 text-sm sm:text-base">@tastybite</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
