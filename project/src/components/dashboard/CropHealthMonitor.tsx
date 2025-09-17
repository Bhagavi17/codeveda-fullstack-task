import React from 'react';
import { Leaf, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { useUser } from '../../context/UserContext';

export default function CropHealthMonitor() {
  const { user, language } = useUser();

  const cropData = [
    {
      name: 'Cotton',
      nameMr: 'कापूस',
      stage: 'Flowering',
      stageMr: 'फुलणे',
      health: 85,
      trend: 'up',
      issues: ['Minor pest activity detected'],
      issuesMr: ['किरकोळ कीड क्रिया आढळली']
    },
    {
      name: 'Soybean',
      nameMr: 'सोयाबीन',
      stage: 'Pod Development',
      stageMr: 'शेंग विकास',
      health: 92,
      trend: 'up',
      issues: [],
      issuesMr: []
    }
  ];

  const getHealthColor = (health: number) => {
    if (health >= 80) return 'text-green-600 bg-green-100';
    if (health >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? 
      <TrendingUp className="h-4 w-4 text-green-600" /> : 
      <TrendingDown className="h-4 w-4 text-red-600" />;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          {language === 'marathi' ? 'पीक आरोग्य निरीक्षण' : 'Crop Health Monitor'}
        </h2>
        <Leaf className="h-6 w-6 text-green-500" />
      </div>

      <div className="space-y-4">
        {cropData.map((crop, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {language === 'marathi' ? crop.nameMr : crop.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {language === 'marathi' ? 
                    `स्थिती: ${crop.stageMr}` : 
                    `Stage: ${crop.stage}`}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {getTrendIcon(crop.trend)}
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getHealthColor(crop.health)}`}>
                  {crop.health}%
                </span>
              </div>
            </div>

            {/* Health Progress Bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-gray-600">
                  {language === 'marathi' ? 'आरोग्य स्कोअर' : 'Health Score'}
                </span>
                <span className="font-medium">{crop.health}/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    crop.health >= 80 ? 'bg-green-500' :
                    crop.health >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${crop.health}%` }}
                ></div>
              </div>
            </div>

            {/* Issues */}
            {(crop.issues.length > 0 || crop.issuesMr.length > 0) && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800">
                    {language === 'marathi' ? 'लक्ष द्या' : 'Attention Required'}
                  </span>
                </div>
                <ul className="text-sm text-yellow-700 space-y-1">
                  {(language === 'marathi' ? crop.issuesMr : crop.issues).map((issue, issueIndex) => (
                    <li key={issueIndex}>• {issue}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm font-medium">
          {language === 'marathi' ? 'तपशीलवार अहवाल' : 'Detailed Report'}
        </button>
        <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium">
          {language === 'marathi' ? 'तज्ञाचा सल्ला' : 'Expert Consultation'}
        </button>
      </div>
    </div>
  );
}