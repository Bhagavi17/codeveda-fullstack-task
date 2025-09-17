import React, { useState } from 'react';
import { Map, Users, Droplets, Wheat } from 'lucide-react';
import { useUser } from '../../context/UserContext';

export default function RegionalView() {
  const { language } = useUser();
  const [selectedRegion, setSelectedRegion] = useState('vidarbha');

  const regions = {
    vidarbha: {
      name: 'Vidarbha',
      nameMr: 'विदर्भ',
      color: 'bg-orange-500',
      districts: ['Nagpur', 'Amravati', 'Akola', 'Buldhana', 'Washim', 'Yavatmal', 'Wardha', 'Chandrapur', 'Gadchiroli', 'Gondia', 'Bhandara'],
      soilTypes: ['Black Cotton Soil', 'Red Sandy Soil'],
      primaryCrops: ['Cotton', 'Soybean', 'Wheat', 'Gram', 'Jowar', 'Sugarcane'],
      challenges: ['Drought', 'Irregular Monsoons', 'Heat Stress'],
      irrigation: 'Predominantly Rainfed'
    },
    marathwada: {
      name: 'Marathwada',
      nameMr: 'मराठवाडा',
      color: 'bg-blue-500',
      districts: ['Aurangabad', 'Jalna', 'Parbhani', 'Beed', 'Nanded', 'Latur', 'Osmanabad', 'Hingoli'],
      soilTypes: ['Black Soil', 'Red Soil', 'Shallow Black Soil'],
      primaryCrops: ['Cotton', 'Sugarcane', 'Soybean', 'Jowar', 'Bajra', 'Wheat'],
      challenges: ['Severe Drought', 'Water Scarcity', 'Erratic Rainfall'],
      irrigation: 'Limited Irrigation, Groundwater Depletion'
    },
    konkan: {
      name: 'Konkan',
      nameMr: 'कोकण',
      color: 'bg-green-500',
      districts: ['Mumbai', 'Thane', 'Raigad', 'Ratnagiri', 'Sindhudurg'],
      soilTypes: ['Lateritic Soil', 'Alluvial Soil', 'Coastal Sandy Soil'],
      primaryCrops: ['Rice', 'Coconut', 'Mango', 'Cashew', 'Spices', 'Vegetables'],
      challenges: ['Flooding', 'Cyclones', 'High Humidity', 'Salt Intrusion'],
      irrigation: 'Abundant Rainfall, River Irrigation'
    }
  };

  const currentRegion = regions[selectedRegion as keyof typeof regions];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          {language === 'marathi' ? 'प्रादेशिक दृश्य - महाराष्ट्र' : 'Regional View - Maharashtra'}
        </h1>

        {/* Region Selector */}
        <div className="flex flex-wrap gap-4 mb-6">
          {Object.entries(regions).map(([key, region]) => (
            <button
              key={key}
              onClick={() => setSelectedRegion(key)}
              className={`flex items-center space-x-3 px-6 py-3 rounded-lg transition-all ${
                selectedRegion === key
                  ? `${region.color} text-white shadow-lg`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Map className="h-5 w-5" />
              <span className="font-medium">
                {language === 'marathi' ? region.nameMr : region.name}
              </span>
            </button>
          ))}
        </div>

        {/* Region Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Info */}
          <div className={`${currentRegion.color} text-white rounded-xl p-6`}>
            <h2 className="text-xl font-bold mb-4">
              {language === 'marathi' ? currentRegion.nameMr : currentRegion.name}
              {language === 'marathi' ? ' प्रदेश' : ' Region'}
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5" />
                <div>
                  <p className="text-sm opacity-90">
                    {language === 'marathi' ? 'जिल्हे' : 'Districts'}
                  </p>
                  <p className="font-semibold">{currentRegion.districts.length}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Wheat className="h-5 w-5" />
                <div>
                  <p className="text-sm opacity-90">
                    {language === 'marathi' ? 'मुख्य पिके' : 'Primary Crops'}
                  </p>
                  <p className="font-semibold">{currentRegion.primaryCrops.length}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Droplets className="h-5 w-5" />
                <div>
                  <p className="text-sm opacity-90">
                    {language === 'marathi' ? 'सिंचन प्रकार' : 'Irrigation Type'}
                  </p>
                  <p className="font-semibold text-sm">{currentRegion.irrigation}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">
                {language === 'marathi' ? 'जिल्हे' : 'Districts'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {currentRegion.districts.map((district, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-white rounded-full text-sm text-gray-700 border"
                  >
                    {district}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">
                {language === 'marathi' ? 'मुख्य पिके' : 'Primary Crops'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {currentRegion.primaryCrops.map((crop, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm border border-green-200"
                  >
                    {crop}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">
                {language === 'marathi' ? 'मुख्य आव्हाने' : 'Key Challenges'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {currentRegion.challenges.map((challenge, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm border border-red-200"
                  >
                    {challenge}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">
                {language === 'marathi' ? 'मातीचे प्रकार' : 'Soil Types'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {currentRegion.soilTypes.map((soil, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm border border-yellow-200"
                  >
                    {soil}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Current Weather for Region */}
        <div className="mt-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4">
          <h3 className="font-semibold text-gray-800 mb-3">
            {language === 'marathi' 
              ? `${currentRegion.nameMr} प्रदेशातील सध्याचे हवामान`
              : `Current Weather in ${currentRegion.name} Region`}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <p className="text-gray-600">
                {language === 'marathi' ? 'सरासरी तापमान' : 'Average Temperature'}
              </p>
              <p className="text-2xl font-bold text-gray-800">
                {selectedRegion === 'konkan' ? '26°C' : 
                 selectedRegion === 'marathwada' ? '29°C' : '28°C'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-600">
                {language === 'marathi' ? 'आर्द्रता' : 'Humidity'}
              </p>
              <p className="text-2xl font-bold text-gray-800">
                {selectedRegion === 'konkan' ? '78%' : 
                 selectedRegion === 'marathwada' ? '45%' : '62%'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-600">
                {language === 'marathi' ? 'पाऊस संभावना' : 'Rain Probability'}
              </p>
              <p className="text-2xl font-bold text-gray-800">
                {selectedRegion === 'konkan' ? '65%' : 
                 selectedRegion === 'marathwada' ? '15%' : '35%'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}