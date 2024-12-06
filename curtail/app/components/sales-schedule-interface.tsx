import React, { useState } from 'react';
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { XCircle, PlusCircle, Save, Trash2, Search, Printer, RefreshCw, ArrowLeft } from 'lucide-react';

// 支持多选的 MultiSelect 组件
function MultiSelect({ options, value, onChange, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleValueChange = (optionValue: string) => {
    const updatedValue = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : [...value, optionValue];
    onChange(updatedValue);
  };

  return (
    <div className="relative">
      <div
        className="w-full p-2 border rounded cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        {value.length > 0 ? `${value.length} selected` : placeholder}
      </div>
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border rounded shadow-lg">
          {options.map((option) => (
            <div key={option.value} className="flex items-center p-2">
              <Checkbox
                id={option.value}
                checked={value.includes(option.value)}
                onCheckedChange={() => handleValueChange(option.value)}
              />
              <label htmlFor={option.value} className="ml-2 cursor-pointer">
                {option.label}
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface SalesScheduleInterfaceProps {
  selectedDate: Date;
  onBack: () => void;
}

export default function SalesScheduleInterface({ selectedDate, onBack }: SalesScheduleInterfaceProps) {
  const [selectedTime, setSelectedTime] = useState('');
  const [amPm, setAmPm] = useState('上午');
  const timeSlots = Array.from({ length: 12 }, (_, i) => `${(i + 1).toString().padStart(2, '0')}:00`);

  const products = [
    '气球帘', '百叶窗', '窗帘', 'Duette', 'Luminette', '卷帘',
    '罗马帘', '纱帘', '百叶窗', 'Silhouette', '装饰帘', '威尼斯帘',
    '垂直帘', 'Vignette', '木百叶'
  ];

  const rooms = [
    '2间卧室', '3间卧室', '4间卧室', '后卧室', '左后卧室',
    '右后卧室', '地下室', '浴室', '卧室', '衣柜', '书房',
    '餐厅', '套房', '家庭房', '门厅'
  ];

  const leadSources = [
    '905 Living', 'CFBB', '公寓展', '竞赛', '秋季家居展 CNE',
    '画廊', '大多伦多生活'
  ];

  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);

  return (
    <div className="p-4">
      <Button onClick={onBack} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        返回日历
      </Button>
      
      <div className="flex justify-between mb-4">
        <Button variant="outline"><XCircle className="w-4 h-4 mr-2" />关闭</Button>
        <Button variant="outline"><PlusCircle className="w-4 h-4 mr-2" />新建</Button>
        <Button variant="outline"><Save className="w-4 h-4 mr-2" />保存</Button>
        <Button variant="outline"><Trash2 className="w-4 h-4 mr-2" />删除</Button>
        <Button variant="outline"><Search className="w-4 h-4 mr-2" />搜索</Button>
        <Button variant="outline"><Printer className="w-4 h-4 mr-2" />打印</Button>
        <Button variant="outline"><RefreshCw className="w-4 h-4 mr-2" />刷新</Button>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-2xl font-bold">预约信息 ({selectedDate.toLocaleDateString('zh-CN')})</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-2/3">
                  <Label>选择时间</Label>
                  <Select value={selectedTime} onValueChange={setSelectedTime}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择时间" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>{time}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="flex items-center">
                    <Input 
                      type="radio" 
                      id="am" 
                      name="ampm" 
                      checked={amPm === '上午'} 
                      onChange={() => setAmPm('上午')} 
                      className="w-3 h-3 mr-1"
                    />
                    <Label htmlFor="am" className="text-sm">上午</Label>
                  </div>
                  <div className="flex items-center ml-2">
                    <Input 
                      type="radio" 
                      id="pm" 
                      name="ampm" 
                      checked={amPm === '下午'} 
                      onChange={() => setAmPm('下午')} 
                      className="w-3 h-3 mr-1"
                    />
                    <Label htmlFor="pm" className="text-sm">下午</Label>
                  </div>
                </div>
              </div>
              <div>
                <Label>线索编号</Label>
                <Input type="text" />
              </div>
              <Button>确定</Button>
            </div>
            <div>
              <h3 className="font-bold mb-2">请求的产品</h3>
              <MultiSelect
                options={products.map(product => ({ label: product, value: product }))}
                value={selectedProducts}
                onChange={setSelectedProducts}
                placeholder="选择产品"
              />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-bold mb-2">完成的房间</h3>
              <MultiSelect
                options={rooms.map(room => ({ label: room, value: room }))}
                value={selectedRooms}
                onChange={setSelectedRooms}
                placeholder="选择房间"
              />
            </div>
            <div>
              <h3 className="font-bold mb-2">线索来源</h3>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择线索来源" />
                </SelectTrigger>
                <SelectContent>
                  {leadSources.map((source) => (
                    <SelectItem key={source} value={source}>{source}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <Label>客户ID</Label>
            <Input type="text" />
            <Label>称谓</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="选择称谓" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mr">先生</SelectItem>
                <SelectItem value="mrs">女士</SelectItem>
                <SelectItem value="ms">小姐</SelectItem>
              </SelectContent>
            </Select>
            <Label>名字</Label>
            <Input type="text" />
            <Label>姓氏</Label>
            <Input type="text" />
            <Label>地址</Label>
            <Input type="text" />
            <Label>城市</Label>
            <Input type="text" />
            <Label>邮政编码</Label>
            <Input type="text" />
            <div className="flex items-center space-x-2">
              <Checkbox id="setAsCondo" />
              <Label htmlFor="setAsCondo">设为公寓</Label>
            </div>
            <Label>家庭电话</Label>
            <Input type="tel" />
            <Label>工作电话</Label>
            <Input type="tel" />
            <Label>传真</Label>
            <Input type="tel" />
            <Label>电子邮件地址</Label>
            <Input type="email" />
            <Label>备注</Label>
            <textarea className="w-full h-24 p-2 border rounded" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
