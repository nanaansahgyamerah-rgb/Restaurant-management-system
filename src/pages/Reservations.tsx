import React, { useState } from 'react';

export default function Reservations() {
  const [selectedTime, setSelectedTime] = useState('7:00 PM');
  const [formData, setFormData] = useState({
    partySize: '2 people',
    occasion: 'None',
    fullName: '',
    phone: '',
    email: '',
    specialRequests: ''
  });

  const availableTimes = [
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM'
  ];

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Book a Table</h1>
          <p className="text-lg sm:text-xl text-gray-600">Reserve your spot in seconds. Walk-ins welcome based on availability.</p>
          <div className="flex flex-col sm:flex-row sm:space-x-6 mt-4 text-sm text-gray-600 gap-1 sm:gap-0">
            <span>Date: Today</span>
            <span>Time: {selectedTime}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Reservation Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">Reservation Details</h2>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Party Size</label>
                    <input
                      type="text"
                      value={formData.partySize}
                      onChange={(e) => handleFormChange('partySize', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Occasion</label>
                    <input
                      type="text"
                      value={formData.occasion}
                      onChange={(e) => handleFormChange('occasion', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleFormChange('fullName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleFormChange('phone', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleFormChange('email', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
                  <textarea
                    value={formData.specialRequests}
                    onChange={(e) => handleFormChange('specialRequests', e.target.value)}
                    placeholder="Add notes (allergies, accessibility, seating preferences)"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  />
                </div>

                <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200">
                  <p className="text-blue-800 text-sm">
                    Please arrive within 10 minutes of your reservation time. We hold tables for 15 minutes.
                  </p>
                </div>

                <button className="w-full bg-blue-600 text-white py-3 sm:py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-base sm:text-lg">
                  Find a Table
                </button>
              </div>
            </div>
          </div>

          {/* Availability & Summary */}
          <div className="lg:col-span-1 space-y-6">
            {/* Available Times */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Available Times</h3>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-2">
                {availableTimes.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-2 sm:p-3 text-xs sm:text-sm rounded-lg border transition-colors ${
                      selectedTime === time
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">TastyBite</h3>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Open today
                </span>
              </div>
              
              <div className="mb-4">
                <img
                  src="https://images.pexels.com/photos/7130498/pexels-photo-7130498.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop"
                  alt="Restaurant Location Map"
                  className="w-full h-24 sm:h-32 rounded-lg object-cover"
                />
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <p className="font-medium text-gray-900 text-sm">456 Flavor Street, Cityville</p>
                <p>🅿️ Parking available</p>
                <p>♿ Wheelchair accessible</p>
              </div>
              
              <button className="w-full mt-4 border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                Get Directions
              </button>
            </div>

            {/* Confirmation Summary */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Reservation Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Party:</span>
                  <span className="font-medium">{formData.partySize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">Today</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{selectedTime}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Deposit:</span>
                    <span className="font-medium">₵40</span>
                  </div>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-blue-600 text-white py-3 sm:py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm sm:text-base">
                Confirm Reservation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}