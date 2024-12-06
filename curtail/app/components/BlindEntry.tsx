import React, { useState } from 'react';
import SalesScheduleInterface from './sales-schedule-interface';

export default function BlindEntry() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  if (selectedDate) {
    return (
      <SalesScheduleInterface 
        selectedDate={selectedDate} 
        onBack={() => setSelectedDate(null)} 
      />
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Blind Entry</h1>
      <p>Please select a date to schedule a blind entry appointment:</p>
      <input 
        type="date" 
        onChange={(e) => handleDateSelect(new Date(e.target.value))}
        className="mt-2 p-2 border rounded"
      />
    </div>
  );
}