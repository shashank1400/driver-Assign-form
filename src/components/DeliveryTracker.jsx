import React from 'react';
import { Package, Clock, Truck, CheckCircle } from 'lucide-react';

const DeliveryTracker = ({ deliveries }) => {
  const statusCounts = deliveries.reduce((acc, delivery) => {
    acc[delivery.status] = (acc[delivery.status] || 0) + 1;
    return acc;
  }, {});

  const statusConfig = {
    pending: {
      label: 'Pending',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      count: statusCounts.pending || 0
    },
    'in-transit': {
      label: 'In Transit',
      icon: Truck,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      count: statusCounts['in-transit'] || 0
    },
    shipped: {
      label: 'Shipped',
      icon: Package,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      count: statusCounts.shipped || 0
    },
    delivered: {
      label: 'Delivered',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      count: statusCounts.delivered || 0
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Delivery Status Overview</h2>
        <p className="text-sm text-gray-600">Track your delivery progress</p>
      </div>

      <div className="space-y-4">
        {Object.entries(statusConfig).map(([status, config]) => {
          const IconComponent = config.icon;
          const percentage = deliveries.length > 0 ? (config.count / deliveries.length) * 100 : 0;
          
          return (
            <div key={status} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg ${config.bgColor} mr-3`}>
                    <IconComponent className={`h-4 w-4 ${config.color}`} />
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {config.label}
                  </span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {config.count}
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    status === 'pending' ? 'bg-yellow-500' :
                    status === 'in-transit' ? 'bg-blue-500' :
                    status === 'shipped' ? 'bg-purple-500' :
                    'bg-green-500'
                  }`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Total Deliveries</span>
          <span className="text-lg font-bold text-gray-900">{deliveries.length}</span>
        </div>
      </div>
    </div>
  );
};

export default DeliveryTracker;