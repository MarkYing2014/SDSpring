import React, { useState } from 'react';
import { Calendar, Printer, Search, RefreshCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import OrderDetailAndPrint from './order-detail-and-print';

const ProductionDeliverySchedule = () => {
  const [selectedInstaller, setSelectedInstaller] = useState('');
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [activeCell, setActiveCell] = useState<number | null>(null);
  const [cellActions, setCellActions] = useState<{ [key: number]: string }>({});
  const [showOrderDetail, setShowOrderDetail] = useState(false);
  const [selectedOrderDate, setSelectedOrderDate] = useState<Date | null>(null);

  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  
  const getWeekDates = (date: Date) => {
    const week = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(date);
      day.setDate(date.getDate() - date.getDay() + i);
      week.push(day);
    }
    return week;
  };

  const formatDate = (date: Date) => {
    return `${weekDays[date.getDay()]} ${date.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric', year: 'numeric' })}`;
  };

  const weekDates = getWeekDates(currentWeek);

  const handleCellClick = (index: number) => {
    setActiveCell(index);
  };

  const handleMenuItemClick = (action: string, cellIndex: number) => {
    setCellActions(prev => ({
      ...prev,
      [cellIndex]: action
    }));
    setActiveCell(null);

    if (action === 'order') {
      setSelectedOrderDate(weekDates[cellIndex]);
      setShowOrderDetail(true);
    }
  };

  const getCellStyle = (cellIndex: number) => {
    const action = cellActions[cellIndex];
    switch (action) {
      case 'order':
        return 'bg-blue-600';
      case 'memo':
        return 'bg-yellow-400';
      case 'tentative':
        return 'bg-green-400';
      default:
        return '';
    }
  };

  const navigateWeek = (direction: 'forward' | 'backward') => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() + (direction === 'forward' ? 7 : -7));
    setCurrentWeek(newDate);
  };

  if (showOrderDetail && selectedOrderDate) {
    return <OrderDetailAndPrint date={selectedOrderDate} onBack={() => setShowOrderDetail(false)} />;
  }

  return (
    <div className="p-4">
      <Card>
        <CardHeader className="bg-blue-600 text-white">
          <CardTitle className="text-lg font-bold">生产 / 配送进度表</CardTitle>
          <div className="flex space-x-2">
            <Button variant="ghost" size="icon"><Calendar className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" onClick={() => navigateWeek('backward')}><ChevronLeft className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" onClick={() => navigateWeek('forward')}><ChevronRight className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon"><Search className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon"><Printer className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon"><RefreshCcw className="h-4 w-4" /></Button>
            <div className="flex items-center space-x-2">
              <span>生产总计:</span>
              <Input className="w-20 bg-white text-black" value="0 / 0" readOnly />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {weekDates.map((date, index) => (
              <div key={index} className="text-center font-semibold">
                {formatDate(date)}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {weekDates.map((_, index) => (
              <div key={index} className="h-32 border border-gray-300"></div>
            ))}
          </div>
          <div className="flex justify-between items-center">
            <div className="font-semibold">配送</div>
            <div className="flex items-center space-x-2">
              <span>安装人员</span>
              <Select value={selectedInstaller} onValueChange={setSelectedInstaller}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="选择安装人员" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ashim-ameer">Ashim Ameer</SelectItem>
                  {/* 根据需要添加更多安装人员 */}
                </SelectContent>
              </Select>
              <span>本周总计</span>
              <Input className="w-20" value="0" readOnly />
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2 mt-4">
            {weekDates.map((date, index) => (
              <Popover key={index} open={activeCell === index} onOpenChange={(open) => !open && setActiveCell(null)}>
                <PopoverTrigger asChild>
                  <div 
                    className={`h-32 border border-gray-300 cursor-pointer ${getCellStyle(index)}`}
                    onClick={() => handleCellClick(index)}
                  ></div>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <div className="bg-blue-600 text-white p-2">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-white hover:text-blue-200"
                      onClick={() => handleMenuItemClick('order', index)}
                    >
                      订单
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-white hover:text-blue-200"
                      onClick={() => handleMenuItemClick('memo', index)}
                    >
                      备忘录
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-white hover:text-blue-200"
                      onClick={() => handleMenuItemClick('tentative', index)}
                    >
                      暂定
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductionDeliverySchedule;
