import React from 'react';
import { Cloud, Droplets, Thermometer, Wind, Sun, CloudRain } from 'lucide-react';
import { useUser } from '../../context/UserContext';

export default function WeatherCard() {
  const { user, language } = useUser();
  
  // Mock weather data - in real app would come from API
  const weatherData = {
    current: {
      temperature: 28,
      humidity: 65,
      rainfall: 12,
      windSpeed: 8,
      condition: 'partly_cloudy'
    },
    forecast: [
      { day: 'Today', temp: 28, condition: 'partly_cloudy', rain: 20 },
      { day: 'Tomorrow', temp: 31, condition: 'sunny', rain: 0 },
      { day: 'Day 3', temp: 29, condition: 'rainy', rain: 80 },
      { day: 'Day 4', temp: 26, condition: 'cloudy', rain: 40 }
    ]
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny': return <Sun className="h-6 w-6 text-yellow-500" />;
      case 'rainy': return <CloudRain className="h-6 w-6 text-blue-500" />;
      case 'cloudy': return <Cloud className="h-6 w-6 text-gray-500" />;
      case 'partly_cloudy': return <Cloud className="h-6 w-6 text-blue-400" />;
      default: return <Sun className="h-6 w-6 text-yellow-500" />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          {language === 'marathi' ? 'हवामान अहवाल' : 'Weather Report'}
        </h2>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span>{user?.farmDetails.district}</span>
          <span>•</span>
          <span>{new Date().toLocaleDateString()}</span>
        </div>
      </div>

      {/* Current Weather */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3">
              {getWeatherIcon(weatherData.current.condition)}
              <div>
                <h3 className="text-3xl font-bold text-gray-800">
                  {weatherData.current.temperature}°C
                </h3>
                <p className="text-sm text-gray-600">
                  {language === 'marathi' ? 'अंशतः ढगाळ' : 'Partly Cloudy'}
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Droplets className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-gray-500">
                  {language === 'marathi' ? 'आर्द्रता' : 'Humidity'}
                </p>
                <p className="font-semibold">{weatherData.current.humidity}%</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Wind className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-gray-500">
                  {language === 'marathi' ? 'वारा' : 'Wind'}
                </p>
                <p className="font-semibold">{weatherData.current.windSpeed} km/h</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Day Forecast */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          {language === 'marathi' ? '४ दिवसांचा अंदाज' : '4-Day Forecast'}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {weatherData.forecast.map((day, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-xs font-medium text-gray-600 mb-2">{day.day}</p>
              <div className="flex justify-center mb-2">
                {getWeatherIcon(day.condition)}
              </div>
              <p className="text-lg font-bold text-gray-800">{day.temp}°</p>
              <div className="flex items-center justify-center space-x-1 text-xs text-blue-600">
                <Droplets className="h-3 w-3" />
                <span>{day.rain}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}