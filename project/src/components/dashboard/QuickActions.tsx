import React from 'react';
import { Phone, FileText, DollarSign, Users, Smartphone, BookOpen } from 'lucide-react';
import { useUser } from '../../context/UserContext';

export default function QuickActions() {
  const { language } = useUser();

  const actions = [
    {
      id: 'expert',
      title: 'Expert Call',
      titleMr: 'तज्ञ कॉल',
      description: 'Consult agricultural expert',
      descriptionMr: 'कृषी तज्ञाचा सल्ला घ्या',
      icon: Phone,
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      id: 'report',
      title: 'Generate Report',
      titleMr: 'अहवाल तयार करा',
      description: 'Farm analysis report',
      descriptionMr: 'शेती विश्लेषण अहवाल',
      icon: FileText,
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      id: 'market',
      title: 'Market Prices',
      titleMr: 'बाजार दर',
      description: 'Today\'s commodity rates',
      descriptionMr: 'आजचे वस्तू दर',
      icon: DollarSign,
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      id: 'community',
      title: 'Farmer Forum',
      titleMr: 'शेतकरी मंच',
      description: 'Connect with farmers',
      descriptionMr: 'शेतकऱ्यांशी जुडा',
      icon: Users,
      color: 'bg-orange-500 hover:bg-orange-600'
    },
    {
      id: 'schemes',
      title: 'Govt Schemes',
      titleMr: 'सरकारी योजना',
      description: 'Available subsidies',
      descriptionMr: 'उपलब्ध अनुदान',
      icon: BookOpen,
      color: 'bg-teal-500 hover:bg-teal-600'
    },
    {
      id: 'emergency',
      title: 'Emergency Help',
      titleMr: 'आपत्कालीन मदत',
      description: '24/7 helpline',
      descriptionMr: '२४/७ हेल्पलाइन',
      icon: Smartphone,
      color: 'bg-red-500 hover:bg-red-600'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        {language === 'marathi' ? 'द्रुत क्रिया' : 'Quick Actions'}
      </h2>

      <div className="grid grid-cols-1 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              className={`${action.color} text-white rounded-lg p-4 transition-all transform hover:scale-105 shadow-md hover:shadow-lg`}
            >
              <div className="flex items-center space-x-3">
                <Icon className="h-5 w-5" />
                <div className="text-left">
                  <h3 className="font-semibold">
                    {language === 'marathi' ? action.titleMr : action.title}
                  </h3>
                  <p className="text-sm opacity-90">
                    {language === 'marathi' ? action.descriptionMr : action.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}