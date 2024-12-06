"use client";

import React from 'react';
import { CalendarIcon, SlidersIcon, EyeIcon, SquareIcon, WrenchIcon, BoltIcon } from 'lucide-react';

interface HomePageProps {
  setCurrentView: (view: string) => void;
  ProductionButton: React.ComponentType;
}

export default function HomePage({ setCurrentView, ProductionButton }: HomePageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <nav className="container mx-auto px-6 py-3">
          <ul className="flex flex-wrap justify-between items-center">
            <li className="m-2">
              <button onClick={() => setCurrentView('appointments')} className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                <CalendarIcon className="h-5 w-5" />
                <span>预约</span>
              </button>
            </li>
            <li className="m-2">
              <button onClick={() => setCurrentView('orders')} className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                <SlidersIcon className="h-5 w-5" />
                <span>百叶窗录入</span>
              </button>
            </li>
            <li className="m-2">
              <button onClick={() => setCurrentView('blindEntry')} className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                <EyeIcon className="h-5 w-5" />
                <span>窗帘录入</span>
              </button>
            </li>
            <li className="m-2">
              <button onClick={() => setCurrentView('drapesEntry')} className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                <SquareIcon className="h-5 w-5" />
                <span>帘子录入</span>
              </button>
            </li>
            <li className="m-2">
              <button onClick={() => setCurrentView('motorizedBlinds')} className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                <BoltIcon className="h-5 w-5" />
                <span>电动窗帘</span>
              </button>
            </li>
            <li className="m-2">
              <ProductionButton />
            </li>
            <li className="m-2">
              <button onClick={() => setCurrentView('services')} className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                <WrenchIcon className="h-5 w-5" />
                <span>服务</span>
              </button>
            </li>
          </ul>
        </nav>
      </header>
      <main className="flex-grow container mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">欢迎使用窗帘销售管理系统</h1>
        <p className="text-gray-600">请从上方的导航栏选择一个类别开始操作。</p>
      </main>
      <footer className="bg-gray-200 py-4">
        <div className="container mx-auto px-6 text-center text-gray-700">
          © 2023 窗帘销售管理系统。保留所有权利。
        </div>
      </footer>
    </div>
  );
}
