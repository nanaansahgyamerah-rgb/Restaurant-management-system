import React, { useState } from 'react';
import { X } from 'lucide-react';

interface PromoModalProps {
  onClose: () => void;
  onApplyPromo?: (code: string) => void;
}

export default function PromoModal({ onClose, onApplyPromo }: PromoModalProps) {
  const [promoCode, setPromoCode] = useState('');

  const availablePromotions = [
    { code: 'WELCOME15', description: '15% off first order' },
    { code: 'FREEDESSERT', description: 'Complimentary dessert on $30+' }
  ];

  const handleApplyCode = (code?: string) => {
    const codeToApply = code || promoCode;
    if (codeToApply && onApplyPromo) {
      onApplyPromo(codeToApply);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">Add promo code</h2>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <a href="#" className="text-sm text-blue-600 hover:text-blue-700">Deals</a>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Promo code
              </label>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                <input
                  type="text"
                  placeholder="Enter code (e.g., SAVE10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                />
                <button
                  onClick={() => handleApplyCode()}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base w-full sm:w-auto"
                >
                  Apply
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Codes are case-sensitive. One code per order.
              </p>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3">Available promotions</h3>
              <div className="space-y-3">
                {availablePromotions.map((promo) => (
                  <div key={promo.code} className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
                      <div>
                        <p className="font-medium text-gray-900 text-sm sm:text-base">{promo.code}</p>
                        <p className="text-sm text-gray-600">{promo.description}</p>
                      </div>
                      <button
                        onClick={() => handleApplyCode(promo.code)}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm w-full sm:w-auto text-left sm:text-right"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-between space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={onClose}
                className="flex-1 text-gray-700 hover:text-gray-900 transition-colors py-2 text-sm sm:text-base"
              >
                Cancel
              </button>
              <button
                onClick={() => handleApplyCode()}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
              >
                Apply Code
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}