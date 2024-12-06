"use client"

import React, { useState } from 'react';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Plus, Save, Trash, Search, Printer, RefreshCw } from 'lucide-react'
import SalesScheduleInterface from './sales-schedule-interface';

export default function AppointmentScheduler() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [showSalesSchedule, setShowSalesSchedule] = useState(false);
  const [employees] = useState([
    "张三", "李四", "王五", "赵六", 
    "钱七", "孙八", "周九", "吴十"
  ]);
  const [selectedEmployee, setSelectedEmployee] = useState<string | undefined>(undefined);

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setShowSalesSchedule(true);
  };

  if (showSalesSchedule && selectedDate) {
    return (
      <SalesScheduleInterface 
        selectedDate={selectedDate} 
        onBack={() => setShowSalesSchedule(false)} 
      />
    );
  }

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <Button variant="outline"><X className="w-4 h-4 mr-2" />关闭</Button>
        <Button variant="outline"><Plus className="w-4 h-4 mr-2" />新建</Button>
        <Button variant="outline"><Save className="w-4 h-4 mr-2" />保存</Button>
        <Button variant="outline"><Trash className="w-4 h-4 mr-2" />删除</Button>
        <Button variant="outline"><Search className="w-4 h-4 mr-2" />搜索</Button>
        <Button variant="outline"><Printer className="w-4 h-4 mr-2" />打印</Button>
        <Button variant="outline"><RefreshCw className="w-4 h-4 mr-2" />刷新</Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>预约调度系统</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-1 space-y-4">
              <h3 className="text-lg font-semibold">职工列表</h3>
              <Select onValueChange={(value) => setSelectedEmployee(value)}>
                <SelectTrigger>
                  <SelectValue placeholder="选择职工" />
                </SelectTrigger>
                <SelectContent>
                  {employees.map((employee, index) => (
                    <SelectItem key={index} value={employee}>
                      {employee}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="space-y-2">
                <Label htmlFor="phoneNumber">联系电话</Label>
                <Input id="phoneNumber" />
                <Label htmlFor="department">部门</Label>
                <Input id="department" />
                <Label htmlFor="notes">备注</Label>
                <textarea id="notes" className="w-full h-24 p-2 border rounded" />
              </div>
            </div>

            <div className="col-span-2 space-y-4">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={handleDateSelect}
                className="rounded-md border"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-4">
        <Label>今天: {new Date().toLocaleDateString()}</Label>
      </div>
    </div>
  );
}
