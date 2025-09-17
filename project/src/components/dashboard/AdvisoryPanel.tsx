import React from 'react';
import { MessageCircle, Calendar, TrendingUp, Lightbulb } from 'lucide-react';
import { useUser } from '../../context/UserContext';

export default function AdvisoryPanel() {
  const { language } = useUser();

  const advisories = [
    {
      id: 1,
      type: 'weather',
      priority: 'high',
      title: 'Heavy Rainfall Expected',
      titleMr: 'मुसळधार पावसाची अपेक्षा',
      message: 'Prepare drainage systems. Harvest mature crops immediately.',
      messageMr: 'ड्रेनेज सिस्टम तयार करा. परिपक्व पिके ताबडतोब काढा.',
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      type: 'crop',
      priority: 'medium',
      title: 'Optimal Sowing Time',
      titleMr: 'आदर्श पेरणी वेळ',
      message: 'Next week is ideal for sowing wheat in your region.',
      messageMr: 'पुढील आठवडा तुमच्या प्रदेशात गहू पेरणीसाठी योग्य आहे.',
      timestamp: '6 hours ago'
    },
    {
      id: 3,
      type: 'market',
      priority: 'low',
      title: 'Cotton Prices Rising',
      titleMr: 'कापसाचे दर वाढत आहेत',
      message: 'Current market rate: ₹5,800 per quintal. Good time to sell.',
      messageMr: 'सध्याचा बाजार दर: ₹५,८०० प्रति क्विंटल. विक्रीसाठी चांगला वेळ.',
      timestamp: '1 day ago'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'weather': return <Calendar className="h-5 w-5" />;
      case 'crop': return <TrendingUp className="h-5 w-5" />;
      case 'market': return <Lightbulb className="h-5 w-5" />;
      default: return <MessageCircle className="h-5 w-5" />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          {language === 'marathi' ? 'आजचे सल्ले' : "Today's Advisory"}
        </h2>
        <MessageCircle className="h-6 w-6 text-blue-500" />
      </div>

      <div className="space-y-4">
        {advisories.map((advisory) => (
          <div
            key={advisory.id}
            className={`border-l-4 ${getPriorityColor(advisory.priority)} p-4 rounded-r-lg`}
          >
            <div className="flex items-start space-x-3">
              <div className="text-gray-600">
                {getIcon(advisory.type)}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 mb-1">
                  {language === 'marathi' ? advisory.titleMr : advisory.title}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  {language === 'marathi' ? advisory.messageMr : advisory.message}
                </p>
                <p className="text-xs text-gray-400">{advisory.timestamp}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium">
          {language === 'marathi' ? 'सर्व सल्ले पहा' : 'View All Advisories'}
        </button>
      </div>
    </div>
  );
}