import React, { useState, useMemo } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, Printer, RefreshCw, Search, Calendar as CalendarIcon } from 'lucide-react'
import { format, startOfWeek, addDays, isSameDay } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Ensure Calendar component is imported
import { Calendar } from "@/components/ui/calendar"

const jobStatus = {
  inProduction: { label: '生产中', color: 'bg-blue-500' },
  readyForDelivery: { label: '准备交付', color: 'bg-green-500' },
  deliveryPending: { label: '待交付', color: 'bg-yellow-500' },
  overdue: { label: '逾期', color: 'bg-red-500' },
}

const installers = [
  { name: '张三', availability: '可用', weeklyTasks: 3 },
  { name: '李四', availability: '不可用', weeklyTasks: 5 },
  { name: '王五', availability: '可用', weeklyTasks: 2 },
  { name: '赵六', availability: '部分可用', weeklyTasks: 4 },
]

const mockJobs = [
  { id: 1, orderNumber: 'ORD001', installer: '张三', status: 'inProduction', deliveryDate: '2023-09-15', customerName: '客户A' },
  { id: 2, orderNumber: 'ORD002', installer: '李四', status: 'readyForDelivery', deliveryDate: '2023-09-16', customerName: '客户B' },
  { id: 3, orderNumber: 'ORD003', installer: '王五', status: 'deliveryPending', deliveryDate: '2023-09-17', customerName: '客户C' },
  { id: 4, orderNumber: 'ORD004', installer: '赵六', status: 'overdue', deliveryDate: '2023-09-18', customerName: '客户D' },
]

export default function ProductionSchedule() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2023, 8, 15)) // September 15, 2023
  const [selectedInstaller, setSelectedInstaller] = useState(installers[0])
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedTaskStatus, setSelectedTaskStatus] = useState('all')
  const [selectedInstallerFilter, setSelectedInstallerFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredJobs = useMemo(() => mockJobs.filter(job => 
    (selectedStatus === 'all' || job.status === selectedStatus) &&
    (selectedTaskStatus === 'all' || 
     (selectedTaskStatus === 'completed' && job.status === 'readyForDelivery') ||
     (selectedTaskStatus === 'inProgress' && (job.status === 'inProduction' || job.status === 'deliveryPending')) ||
     (selectedTaskStatus === 'overdue' && job.status === 'overdue')) &&
    (selectedInstallerFilter === 'all' || job.installer === selectedInstallerFilter) &&
    (job.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
     job.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
     job.installer.toLowerCase().includes(searchTerm.toLowerCase()))
  ), [selectedStatus, selectedTaskStatus, selectedInstallerFilter, searchTerm])

  const displayDates = useMemo(() => {
    const startDate = startOfWeek(selectedDate, { weekStartsOn: 0 })
    return Array.from({ length: 7 }, (_, i) => addDays(startDate, i))
  }, [selectedDate])

  const renderSchedule = () => (
    <div className="border border-gray-200">
      <div className="grid grid-cols-7 gap-0 border-b border-gray-200">
        {['日', '一', '二', '三', '四', '五', '六'].map((day, index) => (
          <div key={day} className="text-center font-bold p-2 border-r border-gray-200 last:border-r-0">
            <div>{day}</div>
            <div>{format(displayDates[index], 'MM/dd', { locale: zhCN })}</div>
          </div>
        ))}
      </div>
      {installers.map(installer => (
        <div key={installer.name} className="border-b border-gray-200 last:border-b-0">
          <div className="bg-gray-100 p-2 font-bold">
            {installer.name} ({installer.availability})
          </div>
          <div className="grid grid-cols-7 gap-0">
            {displayDates.map(date => (
              <div key={date.toISOString()} className="border-r border-gray-200 last:border-r-0 p-2 h-24 overflow-y-auto">
                {filteredJobs
                  .filter(job => job.installer === installer.name && isSameDay(new Date(job.deliveryDate), date))
                  .map(job => (
                    <Dialog key={job.id}>
                      <DialogTrigger asChild>
                        <div className={`${jobStatus[job.status].color} text-white p-1 mb-1 text-xs rounded cursor-pointer`}>
                          <div>{job.orderNumber}</div>
                          <div>{job.customerName}</div>
                          <Badge>{jobStatus[job.status].label}</Badge>
                        </div>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>任务详情</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="orderNumber">订单号</Label>
                            <Input id="orderNumber" value={job.orderNumber} className="col-span-3" readOnly />
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="customerName">客户名称</Label>
                            <Input id="customerName" value={job.customerName} className="col-span-3" readOnly />
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="installer">安装工</Label>
                            <Input id="installer" value={job.installer} className="col-span-3" readOnly />
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="status">状态</Label>
                            <Input id="status" value={jobStatus[job.status].label} className="col-span-3" readOnly />
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="deliveryDate">交付日期</Label>
                            <Input id="deliveryDate" value={job.deliveryDate} className="col-span-3" readOnly />
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">生产和交付日程</h1>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="icon" onClick={() => setSelectedDate(addDays(selectedDate, -7))}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-[240px] justify-start text-left font-normal",
                  !selectedDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? format(selectedDate, "PPP", { locale: zhCN }) : <span>选择日期</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <Button variant="outline" size="icon" onClick={() => setSelectedDate(addDays(selectedDate, 7))}>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <Input 
            type="search" 
            placeholder="搜索订单、安装工或客户" 
            className="w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button variant="outline" size="icon">
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Printer className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-4">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>生产总览</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div>生产总数: {filteredJobs.length}/{mockJobs.length} 完成</div>
              <div>
                <Label>筛选</Label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="选择状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部</SelectItem>
                    <SelectItem value="inProduction">仅生产中</SelectItem>
                    <SelectItem value="readyForDelivery">仅准备交付</SelectItem>
                    <SelectItem value="deliveryPending">仅待交付</SelectItem>
                    <SelectItem value="overdue">仅逾期</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>按安装工筛选</Label>
                <Select value={selectedInstallerFilter} onValueChange={setSelectedInstallerFilter}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="选择安装工" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部</SelectItem>
                    {installers.map(installer => (
                      <SelectItem key={installer.name} value={installer.name}>{installer.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>任务状况</Label>
                <Select value={selectedTaskStatus} onValueChange={setSelectedTaskStatus}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="选择任务状况" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部任务</SelectItem>
                    <SelectItem value="completed">已完成</SelectItem>
                    <SelectItem value="inProgress">进行中</SelectItem>
                    <SelectItem value="overdue">逾期</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardContent className="p-0">
            {renderSchedule()}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>安装工管理</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-start">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">{selectedInstaller.name}</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>选择安装工</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {installers.map((installer) => (
                  <DropdownMenuItem key={installer.name} onSelect={() => setSelectedInstaller(installer)}>
                    {installer.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <div>
              <div>可用性: {selectedInstaller.availability}</div>
              <div>本周任务: {selectedInstaller.weeklyTasks}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}