import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Printer } from 'lucide-react'

interface OrderDetailAndPrintProps {
  date: Date;
  onBack: () => void;
}

const OrderDetailPage = ({ order, onClose }) => {
  const [activeTab, setActiveTab] = useState('orderInfo');

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="bg-blue-600 text-white">
        <CardTitle className="text-lg font-bold">订单信息</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="orderInfo">订单信息</TabsTrigger>
            <TabsTrigger value="extraInfo">额外信息</TabsTrigger>
          </TabsList>
          <TabsContent value="orderInfo">
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">订单号</label>
                <Input value={order.orderNumber || ''} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">订单日期</label>
                <Input value={order.orderDate || ''} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">面板数量</label>
                <Input value={order.numberOfPanels || ''} readOnly />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700">客户姓名</label>
                <Input value={order.customerName || ''} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">标签名称</label>
                <Input value={order.tagName || ''} readOnly />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700">地址</label>
                <Input value={order.address || ''} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">城市</label>
                <Input value={order.city || ''} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">电话</label>
                <Input value={order.phone || ''} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">工作电话</label>
                <Input value={order.businessPhone || ''} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">销售人员</label>
                <Input value={order.salesPerson || ''} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">金额</label>
                <Input value={order.amount || ''} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">付款</label>
                <Input value={order.payments || ''} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">余额</label>
                <Input value={order.balance || ''} readOnly />
              </div>
            </div>
            <div className="mt-4">
              <Checkbox id="archesInOrder" />
              <label htmlFor="archesInOrder" className="ml-2 text-sm font-medium text-gray-700">
                订单中包含拱形
              </label>
            </div>
            <div className="mt-2">
              <Checkbox id="setAsCondo" />
              <label htmlFor="setAsCondo" className="ml-2 text-sm font-medium text-gray-700">
                设为公寓
              </label>
            </div>
          </TabsContent>
          <TabsContent value="extraInfo">
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700">额外信息</label>
              <textarea
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                rows={4}
                placeholder="在此输入任何额外信息..."
              ></textarea>
            </div>
          </TabsContent>
        </Tabs>
        <div className="flex justify-end space-x-2 mt-6">
          <Button variant="outline" onClick={onClose}>关闭</Button>
          <Button variant="outline" onClick={order.onPrint}>打印</Button>
          <Button variant="outline">删除</Button>
          <Button>插入</Button>
        </div>
      </CardContent>
    </Card>
  );
};

const PrintPreview = ({ order }) => {
  return (
    <div className="p-8 max-w-4xl mx-auto bg-white text-black">
      <div className="text-xl font-bold mb-4">凯迪拉克定制百叶窗</div>
      <div className="text-sm mb-4">
        41 Winges Rd. #4<br />
        Woodbridge, Ontario<br />
        L4L - 6B3<br />
        (416)665 - 9392 / 传真 (905)856 - 6681
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="font-bold">安装人员：{order.installer}</div>
          <div>客户姓名：{order.customerName}</div>
          <div>地址：{order.address}</div>
          <div>城市/省：{order.city}</div>
          <div>邮政编码：{order.postalCode}</div>
          <div>家庭电话：{order.phone}</div>
          <div>工作电话：{order.businessPhone}</div>
          <div>传真：{order.faxPhone}</div>
          <div>电子邮件：{order.email}</div>
        </div>
        <div>
          <div className="font-bold mb-2">安装表</div>
          <div>安装日期：{order.installDate}</div>
          <div>客户ID：{order.customerId}</div>
        </div>
      </div>
      <div className="mb-4">
        <div>销售人员：{order.salesPerson}</div>
        <div>订单号：{order.orderNumber}</div>
        <div>面板数量：{order.numberOfPanels}</div>
        <div>平方英尺：{order.sqrFoot}</div>
        <div>订单金额：${order.amount}</div>
        <div>定金：${order.payments}</div>
      </div>
      <div className="text-2xl font-bold">应付余额：${order.balance}</div>
    </div>
  )
}

export default function OrderDetailAndPrint({ date, onBack }: OrderDetailAndPrintProps) {
  const [isPrinting, setIsPrinting] = useState(false);

  const mockOrder = {
    orderNumber: '2408005',
    orderDate: date.toLocaleDateString('zh-CN'),
    numberOfPanels: '9',
    customerName: '克里斯特尔·富西利女士',
    tagName: '住宅',
    address: '2258 Whitworth Dr',
    city: 'Oakville, Ont',
    postalCode: 'L6M0B4',
    phone: '(647)889 - 9426',
    businessPhone: '',
    faxPhone: '',
    email: '',
    salesPerson: 'Stacie Korman',
    amount: '4,400.00',
    payments: '4,400.00',
    balance: '0.00',
    installer: "Ashim Ameer",
    installDate: "2024年9月9日",
    customerId: "Fus426",
    sqrFoot: "92.49",
  }

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 100);
  }

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <Button onClick={onBack} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        返回
      </Button>
      <h1 className="text-2xl font-bold mb-4">订单详情和打印预览</h1>
      {!isPrinting ? (
        <OrderDetailPage order={{...mockOrder, onPrint: handlePrint}} onClose={onBack} />
      ) : (
        <PrintPreview order={mockOrder} />
      )}
    </div>
  )
}