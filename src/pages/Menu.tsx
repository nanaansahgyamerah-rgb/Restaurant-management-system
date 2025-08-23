import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';

export default function Menu() {
  const { addItem, items, removeItem, getTotal } = useCart();
  const [activeCategory, setActiveCategory] = useState('Starters');

  const categories = [
    { name: 'Starters', count: 6 },
    { name: 'Main Dishes', count: 8 },
    { name: 'Pasta', count: 5 },
    { name: 'Desserts', count: 4 },
    { name: 'Drinks', count: 10 }
  ];

  const menuItems = [
    {
      id: 'starter-1',
      name: 'Tomato Bruschetta',
      description: 'Fresh tomatoes, basil, garlic on toasted bread',
      price: 48,
      category: 'Starters',
      image: 'https://images.pexels.com/photos/5876695/pexels-photo-5876695.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 'starter-2',
      name: 'Crispy Calamari',
      description: 'Golden fried squid with marinara sauce',
      price: 56,
      category: 'Starters',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 'starter-3',
      name: 'Caesar Salad',
      description: 'Crisp romaine, parmesan, croutons, caesar dressing',
      price: 44,
      category: 'Starters',
      image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 'main-1',
      name: 'Grilled Chicken',
      description: 'Herb-marinated chicken breast with seasonal vegetables',
      price: 80,
      category: 'Main Dishes',
      image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 'pasta-1',
      name: 'Seafood Linguine',
      description: 'Fresh pasta with mixed seafood in white wine sauce',
      price: 96,
      category: 'Pasta',
      image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 'dessert-1',
      name: 'Tiramisu',
      description: 'Classic Italian dessert with coffee and mascarpone',
      price: 36,
      category: 'Desserts',
      image: 'https://images.pexels.com/photos/6046629/pexels-photo-6046629.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 'drink-1',
      name: 'Signature Cocktail',
      description: 'House special with premium spirits',
      price: 48,
      category: 'Drinks',
      image: 'https://images.pexels.com/photos/1283566/pexels-photo-1283566.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ];

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  const handleAddToCart = (item: typeof menuItems[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      description: item.description
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Browse the Menu</h1>
          <p className="text-lg sm:text-xl text-gray-600">Order online for pickup or delivery. Freshly prepared, always.</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white p-6 rounded-xl shadow-lg sticky top-24">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setActiveCategory(category.name)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        activeCategory === category.name
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex justify-between">
                        <span>{category.name}</span>
                        <span className="text-gray-500">({category.count})</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Dietary Filters</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Vegan</span>
                  <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">Gluten-free</span>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {filteredItems.map((item) => (
                <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-40 sm:h-48 object-cover"
                  />
                  <div className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{item.name}</h3>
                    <p className="text-sm sm:text-base text-gray-600 mb-4">{item.description}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <span className="text-xl sm:text-2xl font-bold text-blue-600">₵{item.price}</span>
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base w-full sm:w-auto"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart Sidebar */}
          <div className="lg:col-span-1 order-3">
            <div className="bg-white p-6 rounded-xl shadow-lg sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Cart ({items.length} items)
              </h3>
              
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-xs sm:text-sm">{item.name}</h4>
                      <p className="text-gray-600 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900 text-sm">₵{item.price * item.quantity}</p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 text-xs hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {items.length > 0 && (
                <>
                  <div className="border-t pt-4 mb-4">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span>₵{getTotal()}</span>
                    </div>
                  </div>
                  
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium mb-4">
                    Go to Checkout
                  </button>
                </>
              )}

              <div className="border-t pt-4">
                <h4 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">Soup of the Day</h4>
                <p className="text-gray-600 text-sm mb-3">Chef's daily creation</p>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <span className="font-semibold text-blue-600">₵36</span>
                  <button
                    onClick={() => handleAddToCart({
                      id: 'soup-daily',
                      name: 'Soup of the Day',
                      price: 36,
                      category: 'Starters',
                      image: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
                      description: "Chef's daily creation"
                    })}
                    className="bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm w-full sm:w-auto"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}