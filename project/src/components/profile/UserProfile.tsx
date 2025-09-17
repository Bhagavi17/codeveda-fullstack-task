import React, { useState } from 'react';
import { User, MapPin, Droplets, Wheat, Edit3, Save, X } from 'lucide-react';
import { useUser } from '../../context/UserContext';

export default function UserProfile() {
  const { user, setUser, language } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(user?.farmDetails || {});

  if (!user) return null;

  const handleSave = () => {
    if (user) {
      setUser({
        ...user,
        farmDetails: { ...editForm }
      });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm(user.farmDetails);
    setIsEditing(false);
  };

  const soilTypes = [
    'Black Cotton Soil', 'Red Sandy Soil', 'Black Soil', 'Red Soil', 
    'Shallow Black Soil', 'Lateritic Soil', 'Alluvial Soil', 'Coastal Sandy Soil'
  ];

  const irrigationTypes = [
    'Rainfed', 'Canal Irrigation', 'Drip Irrigation', 'Sprinkler Irrigation',
    'Bore Well', 'River Irrigation', 'Tank Irrigation'
  ];

  const cropOptions = [
    'Cotton', 'Soybean', 'Wheat', 'Gram', 'Jowar', 'Sugarcane', 
    'Rice', 'Coconut', 'Mango', 'Cashew', 'Bajra', 'Vegetables'
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-green-100">
                {language === 'marathi' ? 'अनुभवी शेतकरी' : 'Experienced Farmer'}
              </p>
              <p className="text-sm text-green-200">
                {user.farmDetails.farmingExperience} {language === 'marathi' ? 'वर्षांचा अनुभव' : 'years experience'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all"
          >
            <Edit3 className="w-4 h-4" />
            <span>{language === 'marathi' ? 'संपादित करा' : 'Edit Profile'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            {language === 'marathi' ? 'वैयक्तिक माहिती' : 'Personal Information'}
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language === 'marathi' ? 'नाव' : 'Name'}
              </label>
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <User className="w-5 h-5 text-gray-500" />
                <span className="text-gray-800">{user.name}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language === 'marathi' ? 'फोन नंबर' : 'Phone Number'}
              </label>
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-800">{user.phoneNumber}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language === 'marathi' ? 'ईमेल' : 'Email'}
              </label>
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-800">{user.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Farm Location */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              {language === 'marathi' ? 'शेताचे स्थान' : 'Farm Location'}
            </h2>
            <MapPin className="w-6 h-6 text-blue-500" />
          </div>
          
          <div className="space-y-4">
            {isEditing ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'marathi' ? 'जिल्हा' : 'District'}
                  </label>
                  <input
                    type="text"
                    value={editForm.district}
                    onChange={(e) => setEditForm({...editForm, district: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'marathi' ? 'तालुका' : 'Tehsil'}
                  </label>
                  <input
                    type="text"
                    value={editForm.tehsil}
                    onChange={(e) => setEditForm({...editForm, tehsil: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'marathi' ? 'गाव' : 'Village'}
                  </label>
                  <input
                    type="text"
                    value={editForm.village}
                    onChange={(e) => setEditForm({...editForm, village: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 w-20">
                    {language === 'marathi' ? 'जिल्हा:' : 'District:'}
                  </span>
                  <span className="text-gray-800 font-medium">{user.farmDetails.district}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 w-20">
                    {language === 'marathi' ? 'तालुका:' : 'Tehsil:'}
                  </span>
                  <span className="text-gray-800 font-medium">{user.farmDetails.tehsil}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 w-20">
                    {language === 'marathi' ? 'गाव:' : 'Village:'}
                  </span>
                  <span className="text-gray-800 font-medium">{user.farmDetails.village}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 w-20">
                    {language === 'marathi' ? 'प्रदेश:' : 'Region:'}
                  </span>
                  <span className="text-gray-800 font-medium">{user.farmDetails.region}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Farm Details */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              {language === 'marathi' ? 'शेताचे तपशील' : 'Farm Details'}
            </h2>
            <Wheat className="w-6 h-6 text-green-500" />
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language === 'marathi' ? 'शेताचा आकार (एकर)' : 'Farm Size (Acres)'}
              </label>
              {isEditing ? (
                <input
                  type="number"
                  value={editForm.farmSize}
                  onChange={(e) => setEditForm({...editForm, farmSize: parseFloat(e.target.value)})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-800 font-medium">{user.farmDetails.farmSize} acres</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language === 'marathi' ? 'मातीचा प्रकार' : 'Soil Type'}
              </label>
              {isEditing ? (
                <select
                  value={editForm.soilType}
                  onChange={(e) => setEditForm({...editForm, soilType: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {soilTypes.map(soil => (
                    <option key={soil} value={soil}>{soil}</option>
                  ))}
                </select>
              ) : (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-800 font-medium">{user.farmDetails.soilType}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Irrigation & Crops */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              {language === 'marathi' ? 'सिंचन आणि पिके' : 'Irrigation & Crops'}
            </h2>
            <Droplets className="w-6 h-6 text-blue-500" />
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language === 'marathi' ? 'सिंचन प्रकार' : 'Irrigation Type'}
              </label>
              {isEditing ? (
                <select
                  value={editForm.irrigationType}
                  onChange={(e) => setEditForm({...editForm, irrigationType: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {irrigationTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              ) : (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-800 font-medium">{user.farmDetails.irrigationType}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language === 'marathi' ? 'सध्याची पिके' : 'Current Crops'}
              </label>
              <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg">
                {user.farmDetails.currentCrops.map((crop, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm border border-green-200"
                  >
                    {crop}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Actions */}
      {isEditing && (
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>{language === 'marathi' ? 'जतन करा' : 'Save Changes'}</span>
          </button>
          <button
            onClick={handleCancel}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
            <span>{language === 'marathi' ? 'रद्द करा' : 'Cancel'}</span>
          </button>
        </div>
      )}
    </div>
  );
}