"use client";

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import dynamic from 'next/dynamic';
import HomePage from './HomePage';
import OrderManagementUI from './order-management-ui';
import SalesScheduleInterface from './sales-schedule-interface';
import ProductionSchedule from './production-schedule';
import CompleteProductionDeliverySchedule from './complete-production-delivery-schedule';
import ElectricShadeOrderForm from './electric-shade-order-form';
import { CogIcon } from 'lucide-react';

const AppointmentScheduler = dynamic(() => import('./appointment-scheduling-interface').then(mod => {
  console.log("AppointmentScheduler loaded");
  return mod;
}), {
  loading: () => <p>加载预约调度器中...</p>,
});

export default function MainLayout() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    console.log("Current view:", currentView);
  }, [currentView]);

  const handleBackToHome = () => setCurrentView('home');

  return (
    <div className="flex flex-col min-h-screen">
      {currentView === 'home' && (
        <HomePage 
          setCurrentView={setCurrentView} 
          ProductionButton={() => (
            <Popover>
              <PopoverTrigger asChild>
                <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                  <CogIcon className="h-5 w-5" />
                  <span>生产</span>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-40">
                <div className="flex flex-col space-y-2">
                  <Button onClick={() => setCurrentView('production')} variant="ghost">生产状态</Button>
                  <Button onClick={() => setCurrentView('delivery')} variant="ghost">配送</Button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        />
      )}
      {currentView === 'orders' && (
        <div className="flex-grow p-4">
          <Button onClick={handleBackToHome} className="mb-4">返回主页</Button>
          <OrderManagementUI />
        </div>
      )}
      {currentView === 'appointments' && (
        <div className="flex-grow p-4">
          <Button onClick={handleBackToHome} className="mb-4">返回主页</Button>
          <AppointmentScheduler />
        </div>
      )}
      {currentView === 'blindEntry' && (
        <div className="flex-grow p-4">
          <Button onClick={handleBackToHome} className="mb-4">返回主页</Button>
          <SalesScheduleInterface 
            selectedDate={selectedDate}
            onBack={handleBackToHome}
          />
        </div>
      )}
      {currentView === 'drapesEntry' && (
        <div className="flex-grow p-4">
          <Button onClick={handleBackToHome} className="mb-4">返回主页</Button>
          <OrderManagementUI />
        </div>
      )}
      {currentView === 'motorizedBlinds' && (
        <div className="flex-grow p-4">
          <Button onClick={handleBackToHome} className="mb-4">返回主页</Button>
          <ElectricShadeOrderForm />
        </div>
      )}
      {currentView === 'production' && (
        <div className="flex-grow p-4">
          <Button onClick={handleBackToHome} className="mb-4">返回主页</Button>
          <ProductionSchedule />
        </div>
      )}
      {currentView === 'delivery' && (
        <div className="flex-grow p-4">
          <Button onClick={handleBackToHome} className="mb-4">返回主页</Button>
          <CompleteProductionDeliverySchedule />
        </div>
      )}
    </div>
  );
}