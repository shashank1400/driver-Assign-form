import React, { useState } from 'react';
import { Package, MapPin, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

const DeliveryList = ({ deliveries, onUpdateStatus }) => {
  const [expandedDelivery, setExpandedDelivery] = useState(null);

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800' },
      'in-transit': { label: 'In Transit', className: 'bg-blue-100 text-blue-800' },
      shipped: { label: 'Shipped', className: 'bg-purple-100 text-purple-800' },
      delivered: { label: 'Delivered', className: 'bg-green-100 text-green-800' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
        {config.label}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const handleStatusChange = (deliveryId, newStatus) => {
    onUpdateStatus(deliveryId, newStatus);
  };

  const toggleExpanded = (deliveryId) => {
    setExpandedDelivery(expandedDelivery === deliveryId ? null : deliveryId);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Package className="h-6 w-6 text-gray-600 mr-3" />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Assigned Deliveries</h2>
              <p className="text-sm text-gray-600">Manage your delivery tasks</p>
            </div>
          </div>
          <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
            {deliveries.length} deliveries
          </span>
        </div>
      </div>

      <div className="divide-y divide-gray-200">
        {deliveries.map((delivery) => (
          <div key={delivery.id} className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-medium text-gray-900">
                    {delivery.trackingNumber}
                  </h3>
                  {getStatusBadge(delivery.status)}
                </div>
                
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{delivery.destination}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>Due: {formatDate(delivery.dueDate)}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <select
                  value={delivery.status}
                  onChange={(e) => handleStatusChange(delivery.id, e.target.value)}
                  className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="pending">Pending</option>
                  <option value="in-transit">In Transit</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>
                
                <button
                  onClick={() => toggleExpanded(delivery.id)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                >
                  {expandedDelivery === delivery.id ? (
                    <ChevronUp className="h-5 w-5" />
                  ) : (
                    <ChevronDown className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {expandedDelivery === delivery.id && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Delivery Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Customer:</span>
                        <span className="font-medium">{delivery.customer}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Package Weight:</span>
                        <span className="font-medium">{delivery.weight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Priority:</span>
                        <span className={`font-medium ${
                          delivery.priority === 'high' ? 'text-red-600' :
                          delivery.priority === 'medium' ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {delivery.priority.charAt(0).toUpperCase() + delivery.priority.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Timeline</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Created:</span>
                        <span className="font-medium">{formatDate(delivery.createdAt)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Updated:</span>
                        <span className="font-medium">{formatDate(delivery.lastUpdated)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {delivery.notes && (
                  <div className="mt-4">
                    <h4 className="font-medium text-gray-900 mb-2">Notes</h4>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-md">
                      {delivery.notes}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {deliveries.length === 0 && (
        <div className="p-12 text-center">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No deliveries assigned</h3>
          <p className="text-gray-600">Check back later for new delivery assignments.</p>
        </div>
      )}
    </div>
  );
};

export default DeliveryList;