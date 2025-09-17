import React, { useState } from 'react';
import { AlertTriangle, Lightbulb, TrendingUp, Calendar } from 'lucide-react';
import { useUser } from '../../context/UserContext';

export default function AdvisoryCenter() {
  const { language } = useUser();
  const [selectedCategory, setSelectedCategory] = useState('weather');

  const categories = [
    { id: 'weather', name: 'Weather', nameMr: 'हवामान', icon: Calendar },
    { id: 'crop', name: 'Crop Management', nameMr: 'पीक व्यवस्थापन', icon: TrendingUp },
    { id: 'pest', name: 'Pest Control', nameMr: 'कीड नियंत्रण', icon: AlertTriangle },
    { id: 'market', name: 'Market Insights', nameMr: 'बाजार माहिती', icon: Lightbulb }
  ];

  const advisoryData = {
    weather: [
      {
        title: 'Monsoon Preparedness',
        titleMr: 'पावसाळी तयारी',
        description: 'Heavy rainfall expected next week. Prepare drainage systems.',
        descriptionMr: 'पुढील आठवड्यात मुसळधार पाऊस अपेक्षित. ड्रेनेज सिस्टम तयार करा.',
        priority: 'high',
        region: 'All Regions',
        actions: ['Check drainage', 'Harvest mature crops', 'Prepare storage']
      },
      {
        title: 'Temperature Rise Alert',
        titleMr: 'तापमान वाढीची सूचना',
        description: 'Temperatures may reach 35°C. Take precautions for heat stress.',
        descriptionMr: 'तापमान ३५°C पर्यंत पोहोचू शकते. उष्णताच्या तणावासाठी खबरदारी घ्या.',
        priority: 'medium',
        region: 'Marathwada',
        actions: ['Increase irrigation', 'Provide shade', 'Monitor cattle']
      }
    ],
    crop: [
      {
        title: 'Cotton Flowering Stage Care',
        titleMr: 'कापूस फुलणी अवस्था काळजी',
        description: 'Critical care needed during flowering stage of cotton.',
        descriptionMr: 'कापसाच्या फुलणी अवस्थेत गुरुत्वाकर्षणाची काळजी आवश्यक.',
        priority: 'high',
        region: 'Vidarbha',
        actions: ['Monitor flowering', 'Control pests', 'Maintain moisture']
      },
      {
        title: 'Soybean Harvest Time',
        titleMr: 'सोयाबीन कापणीची वेळ',
        description: 'Optimal harvesting time for soybean crop is approaching.',
        descriptionMr: 'सोयाबीन पिकासाठी योग्य कापणीची वेळ जवळ आली आहे.',
        priority: 'medium',
        region: 'All Regions',
        actions: ['Check pod maturity', 'Plan harvesting', 'Arrange storage']
      }
    ],
    pest: [
      {
        title: 'Bollworm Alert',
        titleMr: 'बॉलवर्म सूचना',
        description: 'Increased bollworm activity detected in cotton fields.',
        descriptionMr: 'कापूस शेतात बॉलवर्मची वाढती क्रिया आढळली.',
        priority: 'high',
        region: 'Vidarbha',
        actions: ['Apply insecticide', 'Monitor regularly', 'Use pheromone traps']
      },
      {
        title: 'Aphid Control',
        titleMr: 'मावा नियंत्रण',
        description: 'Aphid infestation reported in vegetable crops.',
        descriptionMr: 'भाजीपाला पिकांमध्ये मावाचा प्रादुर्भाव नोंदवला.',
        priority: 'medium',
        region: 'Konkan',
        actions: ['Use neem oil', 'Introduce ladybugs', 'Regular monitoring']
      }
    ],
    market: [
      {
        title: 'Cotton Price Surge',
        titleMr: 'कापसाच्या किंमतीत वाढ',
        description: 'Cotton prices have increased by 12% this week.',
        descriptionMr: 'या आठवड्यात कापसाच्या किंमती १२% वाढल्या आहेत.',
        priority: 'high',
        region: 'All Regions',
        actions: ['Consider selling', 'Check quality standards', 'Contact buyers']
      },
      {
        title: 'Onion Demand Rising',
        titleMr: 'कांद्याची मागणी वाढत आहे',
        description: 'Export demand for onions increasing significantly.',
        descriptionMr: 'कांद्याची निर्यात मागणी लक्षणीय वाढत आहे.',
        priority: 'medium',
        region: 'Marathwada',
        actions: ['Plan next season', 'Quality improvement', 'Export certification']
      }
    ]
  };

  const currentAdvisories = advisoryData[selectedCategory as keyof typeof advisoryData];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-50';
      case 'medium': return 'border-yellow-500 bg-yellow-50';
      case 'low': return 'border-green-500 bg-green-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          {language === 'marathi' ? 'सल्ला केंद्र' : 'Advisory Center'}
        </h1>

        {/* Category Selection */}
        <div className="flex flex-wrap gap-3 mb-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">
                  {language === 'marathi' ? category.nameMr : category.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Advisory Cards */}
        <div className="space-y-4">
          {currentAdvisories.map((advisory, index) => (
            <div
              key={index}
              className={`border-l-4 ${getPriorityColor(advisory.priority)} p-6 rounded-r-lg`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {language === 'marathi' ? advisory.titleMr : advisory.title}
                  </h3>
                  <p className="text-gray-600 mb-2">
                    {language === 'marathi' ? advisory.descriptionMr : advisory.description}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>Region: {advisory.region}</span>
                    <span>Priority: {advisory.priority.charAt(0).toUpperCase() + advisory.priority.slice(1)}</span>
                  </div>
                </div>
              </div>

              {/* Action Items */}
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">
                  {language === 'marathi' ? 'अमलबजावणी पावले:' : 'Action Steps:'}
                </h4>
                <ul className="space-y-1">
                  {advisory.actions.map((action, actionIndex) => (
                    <li key={actionIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mt-4">
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium">
                  {language === 'marathi' ? 'तपशील' : 'View Details'}
                </button>
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium">
                  {language === 'marathi' ? 'तज्ञाचा सल्ला' : 'Expert Advice'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Contact */}
        <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <h3 className="font-semibold text-red-800">
              {language === 'marathi' ? 'आपत्कालीन संपर्क' : 'Emergency Contact'}
            </h3>
          </div>
          <p className="text-sm text-red-700 mb-3">
            {language === 'marathi' 
              ? 'गंभीर परिस्थितीत तात्काळ संपर्क साधा'
              : 'For critical situations, contact immediately'}
          </p>
          <div className="flex space-x-3">
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium">
              📞 Helpline: 1800-180-1551
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
              💬 WhatsApp Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}