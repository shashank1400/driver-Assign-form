import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import DashboardHeader from '../components/DashboardHeader.jsx';
import DriverInfo from '../components/DriverInfo.jsx';
import DeliveryTracker from '../components/DeliveryTracker.jsx';
import DeliveryList from '../components/DeliveryList.jsx';
import { mockDeliveries } from '../utils/mockData.js';

const DashboardPage = () => {
  const { user } = useAuth();
  const [deliveries, setDeliveries] = useState(mockDeliveries);

  const updateDeliveryStatus = (deliveryId, newStatus) => {
    setDeliveries(prev => 
      prev.map(delivery => 
        delivery.id === deliveryId 
          ? { ...delivery, status: newStatus, lastUpdated: new Date().toISOString() }
          : delivery
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your deliveries and track your progress
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Driver Info and Delivery Tracker */}
          <div className="lg:col-span-1 space-y-6">
            <DriverInfo />
            <DeliveryTracker deliveries={deliveries} />
          </div>

          {/* Right Column - Delivery List */}
          <div className="lg:col-span-2">
            <DeliveryList 
              deliveries={deliveries} 
              onUpdateStatus={updateDeliveryStatus}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;