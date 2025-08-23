import React, { useState } from 'react';
import { Search, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';

export default function AdminReservations() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewType, setViewType] = useState('Week View');

  const weekDays = [
    { day: 'Mon 10', bookings: 12, tables: 8 },
    { day: 'Tue 11', bookings: 8, tables: 6 },
    { day: 'Wed 12', bookings: 15, tables: 10 },
    { day: 'Thu 13', bookings: 10, tables: 7 },
    { day: 'Fri 14', bookings: 18, tables: 12 },
    { day: 'Sat 15', bookings: 22, tables: 15, isToday: true },
    { day: 'Sun 16', bookings: 14, tables: 9 }
  ];

  const upcomingReservations = [
    { name: 'Sarah Johnson', party: '4 people', time: '7:00 PM', image: 'https://images.pexels.com/photos/3771832/pexels-photo-3771832.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop' },
    { name: 'Michael Chen', party: '2 people', time: '7:30 PM', image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop' },
    { name: 'Emily Davis', party: '6 people', time: '8:00 PM', image: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop' }
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      
      <div className="flex-1 ml-64">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search reservations, guests, tables..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-80"
              />
            </div>
            <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Calendar and Controls */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h1 className="text-2xl font-bold text-gray-900">Reservations</h1>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setViewType('Week View')}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        viewType === 'Week View'
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      Week View
                    </button>
                    <button
                      onClick={() => setViewType('Day View')}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        viewType === 'Day View'
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      Day View
                    </button>
                  </div>
                </div>

                {/* Calendar Navigation */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h2 className="text-lg font-semibold text-gray-900">March 2025</h2>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Today
                  </button>
                </div>

                {/* Week Calendar */}
                <div className="grid grid-cols-7 gap-2">
                  {weekDays.map((day, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-2 transition-colors cursor-pointer ${
                        day.isToday
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-900">{day.day}</p>
                        <p className="text-xs text-gray-600 mt-1">{day.bookings} bookings</p>
                        <p className="text-xs text-gray-600">{day.tables} tables</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Today's Bookings */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Bookings</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-blue-600">14</p>
                    <p className="text-sm text-gray-600">Total</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">6</p>
                    <p className="text-sm text-gray-600">Upcoming</p>
                  </div>
                </div>
              </div>

              {/* Upcoming Reservations */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Reservations</h3>
                <div className="space-y-3">
                  {upcomingReservations.map((reservation, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <img
                        src={reservation.image}
                        alt={reservation.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{reservation.name}</p>
                        <p className="text-sm text-gray-600">{reservation.party} • {reservation.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reservation Form */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">New Reservation</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <input
                    type="time"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <input
                    type="number"
                    placeholder="Party Size"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <textarea
                    placeholder="Notes"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  />
                  <div className="flex space-x-2">
                    <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                      Clear
                    </button>
                    <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      Save Reservation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}