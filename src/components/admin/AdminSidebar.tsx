import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  ClipboardList, 
  Calendar, 
  Package, 
  Users, 
  Settings, 
  Menu as MenuIcon,
  Grid3X3,
  LogOut,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function AdminSidebar() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [expandedSections, setExpandedSections] = React.useState<string[]>(['management', 'site-settings']);

  const isActive = (path: string) => location.pathname === path;
  
  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const mainNavItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/pos', label: 'POS', icon: ShoppingCart },
    { path: '/admin/orders', label: 'Orders', icon: ClipboardList },
    { path: '/admin/reservations', label: 'Reservations', icon: Calendar },
    { path: '/admin/inventory', label: 'Inventory', icon: Package }
  ];

  return (
    <div className="w-64 bg-gray-900 text-white h-screen flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">T</span>
          </div>
          <span className="text-xl font-semibold">TastyBite Admin</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {mainNavItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
              isActive(item.path)
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        ))}

        {/* Management Section */}
        <div className="pt-4">
          <button
            onClick={() => toggleSection('management')}
            className="flex items-center justify-between w-full px-3 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5" />
              <span>Management</span>
            </div>
            {expandedSections.includes('management') ? 
              <ChevronDown className="w-4 h-4" /> : 
              <ChevronRight className="w-4 h-4" />
            }
          </button>
          
          {expandedSections.includes('management') && (
            <div className="ml-8 mt-2 space-y-1">
              <Link
                to="/admin/admins"
                className={`block px-3 py-2 rounded-lg transition-colors ${
                  isActive('/admin/admins')
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                Admins
              </Link>
            </div>
          )}
        </div>

        {/* Site Settings Section */}
        <div>
          <button
            onClick={() => toggleSection('site-settings')}
            className="flex items-center justify-between w-full px-3 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Settings className="w-5 h-5" />
              <span>Site Settings</span>
            </div>
            {expandedSections.includes('site-settings') ? 
              <ChevronDown className="w-4 h-4" /> : 
              <ChevronRight className="w-4 h-4" />
            }
          </button>
          
          {expandedSections.includes('site-settings') && (
            <div className="ml-8 mt-2 space-y-1">
              <Link
                to="/admin/menu-management"
                className={`block px-3 py-2 rounded-lg transition-colors ${
                  isActive('/admin/menu-management')
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                Menu
              </Link>
              <Link
                to="/admin/categories"
                className={`block px-3 py-2 rounded-lg transition-colors ${
                  isActive('/admin/categories')
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                Categories
              </Link>
              <Link
                to="/admin/settings"
                className={`block px-3 py-2 rounded-lg transition-colors ${
                  isActive('/admin/settings')
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                General Settings
              </Link>
            </div>
          )}
        </div>

        <Link
          to="/admin/profile"
          className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
            isActive('/admin/profile')
              ? 'bg-blue-600 text-white'
              : 'text-gray-300 hover:bg-gray-800 hover:text-white'
          }`}
        >
          <Users className="w-5 h-5" />
          <span>Profile</span>
        </Link>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center space-x-3 mb-3">
          <img
            src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop"
            alt={user?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="text-sm font-medium text-white">{user?.name}</p>
            <p className="text-xs text-gray-400">Super Admin</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center space-x-2 w-full px-3 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}