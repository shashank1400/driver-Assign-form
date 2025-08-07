import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { User, Truck, MapPin, Clock } from 'lucide-react';

const DriverInfo = () => {
  const { user } = useAuth();

  const driverStats = [
    { label: 'Total Deliveries', value: '124', icon: MapPin },
    { label: 'Hours Driven', value: '8.5', icon: Clock },
    { label: 'Vehicle Status', value: 'Active', icon: Truck }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center mb-6">
        <div className="bg-blue-100 p-3 rounded-full mr-4">
          <User className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Driver Profile</h2>
          <p className="text-sm text-gray-600">Your current information</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span className="text-sm text-gray-600">Driver ID</span>
          <span className="font-medium text-gray-900">{user?.id}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span className="text-sm text-gray-600">Name</span>
          <span className="font-medium text-gray-900">{user?.name}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span className="text-sm text-gray-600">Vehicle</span>
          <span className="font-medium text-gray-900">{user?.vehicle || 'Not assigned'}</span>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 mb-4">Today's Stats</h3>
        <div className="grid grid-cols-1 gap-4">
          {driverStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <IconComponent className="h-5 w-5 text-gray-600 mr-3" />
                  <span className="text-sm text-gray-600">{stat.label}</span>
                </div>
                <span className="font-semibold text-gray-900">{stat.value}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DriverInfo;