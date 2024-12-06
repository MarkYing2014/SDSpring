"use client";

import MainLayout from './components/main-layout';

export default function Home() {
  console.log("Rendering Home page");
  return (
    <div className="app-container">
      <MainLayout />
    </div>
  );
}
