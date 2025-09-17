import React from 'react';
import { Cloud, User, Map, AlertTriangle, Home, Globe } from 'lucide-react';
import { useUser } from '../../context/UserContext';

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export default function Header({ currentView, onViewChange }: HeaderProps) {
  const { user, language, setLanguage } = useUser();

  const menuItems = [
    { id: 'dashboard', label: language === 'marathi' ? 'मुख्य पृष्ठ' : 'Dashboard', icon: Home },
    { id: 'regional', label: language === 'marathi' ? 'प्रादेशिक दृश्य' : 'Regional View', icon: Map },
    { id: 'advisory', label: language === 'marathi' ? 'सल्ला केंद्र' : 'Advisory Center', icon: AlertTriangle },
    { id: 'profile', label: language === 'marathi' ? 'प्रोफाइल' : 'Profile', icon: User }
  ];

  return (
    <header className="bg-white shadow-lg border-b-4 border-green-500">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="bg-green-500 p-2 rounded-lg">
              <Cloud className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                {language === 'marathi' ? 'महाराष्ट्र हवामान सल्लागार' : 'Maharashtra Climate Advisory'}
              </h1>
              <p className="text-xs text-gray-500">
                {language === 'marathi' ? 'शेतकऱ्यांसाठी' : 'For Farmers'}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                    currentView === item.id
                      ? 'bg-green-100 text-green-700 shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Language Toggle and User Info */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setLanguage(language === 'english' ? 'marathi' : 'english')}
              className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Globe size={16} />
              <span>{language === 'english' ? 'मराठी' : 'English'}</span>
            </button>
            
            {user && (
              <div className="flex items-center space-x-2 bg-green-50 px-3 py-2 rounded-lg">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-800">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.farmDetails.district}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-gray-200">
          <div className="flex space-x-1 py-2 overflow-x-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg whitespace-nowrap transition-all ${
                    currentView === item.id
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}