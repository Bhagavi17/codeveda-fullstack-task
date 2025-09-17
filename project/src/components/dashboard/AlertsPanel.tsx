import React from 'react';
import { AlertTriangle, Info, CheckCircle, X } from 'lucide-react';
import { useUser } from '../../context/UserContext';

export default function AlertsPanel() {
  const { language } = useUser();
  const [alerts, setAlerts] = React.useState([
    {
      id: 1,
      type: 'warning',
      title: 'Heavy Rainfall Alert',
      titleMr: 'मुसळधार पाऊस चेतावणी',
      message: 'Rainfall expected 50-75mm in next 24 hours. Prepare drainage.',
      messageMr: 'पुढील २४ तासांत ५०-७५ मिमी पाऊस अपेक्षित. ड्रेनेज तयार करा.',
      urgent: true
    },
    {
      id: 2,
      type: 'info',
      title: 'Fertilizer Application Time',
      titleMr: 'खत वापरण्याची वेळ',
      message: 'Optimal time for DAP application for your cotton crop.',
      messageMr: 'तुमच्या कापूस पिकासाठी डीएपी वापरण्याची योग्य वेळ.',
      urgent: false
    }
  ]);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case 'success': return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'info': return <Info className="h-5 w-5 text-blue-600" />;
      default: return <Info className="h-5 w-5 text-gray-600" />;
    }
  };

  const getAlertColor = (type: string, urgent: boolean) => {
    if (urgent) return 'border-l-red-500 bg-red-50 border border-red-200';
    
    switch (type) {
      case 'warning': return 'border-l-yellow-500 bg-yellow-50 border border-yellow-200';
      case 'success': return 'border-l-green-500 bg-green-50 border border-green-200';
      case 'info': return 'border-l-blue-500 bg-blue-50 border border-blue-200';
      default: return 'border-l-gray-500 bg-gray-50 border border-gray-200';
    }
  };

  const dismissAlert = (id: number) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  if (alerts.length === 0) return null;

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`border-l-4 ${getAlertColor(alert.type, alert.urgent)} p-4 rounded-r-lg`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3 flex-1">
              {getAlertIcon(alert.type)}
              <div>
                <h3 className={`font-semibold ${alert.urgent ? 'text-red-800' : 'text-gray-800'} mb-1`}>
                  {alert.urgent && '🚨 '}
                  {language === 'marathi' ? alert.titleMr : alert.title}
                </h3>
                <p className={`text-sm ${alert.urgent ? 'text-red-700' : 'text-gray-600'}`}>
                  {language === 'marathi' ? alert.messageMr : alert.message}
                </p>
              </div>
            </div>
            <button
              onClick={() => dismissAlert(alert.id)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}