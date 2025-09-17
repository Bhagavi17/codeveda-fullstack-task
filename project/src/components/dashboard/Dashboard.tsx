import React from 'react';
import WeatherCard from './WeatherCard';
import CropHealthMonitor from './CropHealthMonitor';
import AdvisoryPanel from './AdvisoryPanel';
import QuickActions from './QuickActions';
import AlertsPanel from './AlertsPanel';
import { useUser } from '../../context/UserContext';

export default function Dashboard() {
  const { user, language } = useUser();

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          {language === 'marathi' 
            ? `नमस्कार, ${user?.name}!` 
            : `Welcome back, ${user?.name}!`}
        </h1>
        <p className="text-green-100">
          {language === 'marathi'
            ? `${user?.farmDetails.district} विभागातील आजचे हवामान आणि कृषी सल्ला`
            : `Today's weather and agricultural guidance for ${user?.farmDetails.district} region`}
        </p>
      </div>

      {/* Alerts Section */}
      <AlertsPanel />

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Weather and Crop Health */}
        <div className="lg:col-span-2 space-y-6">
          <WeatherCard />
          <CropHealthMonitor />
        </div>

        {/* Right Column - Advisory and Actions */}
        <div className="space-y-6">
          <AdvisoryPanel />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}