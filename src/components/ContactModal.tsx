import React, { useState } from 'react';
import { X, Phone, MessageSquare } from 'lucide-react';

interface ContactModalProps {
  onClose: () => void;
}

export default function ContactModal({ onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: 'Jane Doe',
    phone: '(555) 000-1234',
    notes: 'I have a question about my checkout.'
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">Contact TastyBite</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <p className="text-sm sm:text-base text-gray-600 mb-6">
            Choose how you'd like to reach us. We typically respond within a few minutes during opening hours.
          </p>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border border-gray-200 rounded-lg gap-3 sm:gap-0">
              <div>
                <h3 className="font-medium text-gray-900 text-sm sm:text-base">Call now</h3>
                <p className="text-base sm:text-lg font-semibold text-gray-900 mt-1">(555) 123-4567</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm text-gray-600">11am - 10pm</p>
                <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base w-full sm:w-auto">
                  Dial
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border border-gray-200 rounded-lg gap-3 sm:gap-0">
              <div>
                <h3 className="font-medium text-gray-900 text-sm sm:text-base">Text us</h3>
                <p className="text-sm text-gray-600 mt-1">Send a quick SMS about your order.</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm text-gray-600">Fast</p>
                <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base w-full sm:w-auto">
                  Start SMS
                </button>
              </div>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-medium text-gray-900 text-sm sm:text-base">Call back request</h3>
                <p className="text-sm text-gray-600">Within 30 min</p>
              </div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <textarea
                  placeholder="Notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
                <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base">
                  Request call
                </button>
              </div>
            </div>

            <div className="border-t pt-6">
              <p className="text-xs sm:text-sm text-gray-600 mb-4">
                Having issues with payment? We can help resolve failed charges and order confirmations.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  Payment help
                </button>
                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  Email support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}