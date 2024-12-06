"use client"

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { X, Plus, Save, Trash, Search, Printer, FileText, FilePlus, FileX, FileSearch, PrinterIcon } from 'lucide-react'

interface Product {
  id: number;
  location: string;
  supplier: string;
  width: string;
  length: string;
  type: string;
  pattern: string;
  color: string;
  controlType: string;
  bToB: boolean;
  bChain: boolean;
  sewInWeight: boolean;
}

export default function OrderManagementUI() {
  const [orderDetails, setOrderDetails] = useState({
    orderNumber: '',
    date: new Date().toISOString().split('T')[0],
    salesperson: '',
    tagName: '',
    serviceType: '',
    needsMeasurement: false,
  });

  const [customerInfo, setCustomerInfo] = useState({
    customerId: '',
    title: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    isApartment: false,
    homePhone: '',
    officePhone: '',
    fax: '',
    email: '',
  });

  const [products, setProducts] = useState<Product[]>([]);

  const [financialInfo, setFinancialInfo] = useState({
    subtotal: 0,
    gst: 0,
    pst: 0,
    total: 0,
    balanceDue: 0,
    originalPrice: 0,
    discount: 0,
  });

  const [productionInfo, setProductionInfo] = useState({
    leadNumber: '',
    leadSource: '', // 新增：记录线索来源
    productionStatus: '',
    installationDate: '',
    installer: '',
  });

  const calculateTotal = useCallback(() => {
    const subtotal = financialInfo.originalPrice - financialInfo.discount;
    const gst = subtotal * 0.05; // 假设 GST 是 5%
    const pst = subtotal * 0.07; // 假设 PST 是 7%
    const total = subtotal + gst + pst;
    return { subtotal, gst, pst, total };
  }, [financialInfo.originalPrice, financialInfo.discount]);

  useEffect(() => {
    const { subtotal, gst, pst, total } = calculateTotal();
    setFinancialInfo(prev => ({
      ...prev,
      subtotal,
      gst,
      pst,
      total,
      balanceDue: total // 假设应付款余额等于总计
    }));
  }, [calculateTotal]);

  const handleAddProduct = () => {
    setProducts([...products, { 
      id: Date.now(), 
      location: '', 
      supplier: '', 
      width: '', 
      length: '', 
      type: '', 
      pattern: '', 
      color: '', 
      controlType: '', 
      bToB: false, 
      bChain: false, 
      sewInWeight: false 
    }]);
  };

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter(product => product.id !== id));
  };

  const handleProductChange = (id: number, field: keyof Product, value: string | boolean) => {
    setProducts(products.map(product => 
      product.id === id ? { ...product, [field]: value } : product
    ));
  };

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <Button variant="secondary">
          <X className="w-4 h-4 mr-2" />
          关闭
        </Button>
        <Button variant="secondary">
          <Plus className="w-4 h-4 mr-2" />
          新建
        </Button>
        <Button variant="secondary">
          <Save className="w-4 h-4 mr-2" />
          保存
        </Button>
        <Button variant="secondary">
          <Trash className="w-4 h-4 mr-2" />
          删除
        </Button>
        <Button variant="secondary">
          <Search className="w-4 h-4 mr-2" />
          搜索
        </Button>
        <Button variant="secondary">
          <Printer className="w-4 h-4 mr-2" />
          打印
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>订单管理系统</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">订单信息</h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <div>
                    <Label htmlFor="orderNumber">订单号</Label>
                    <Input id="orderNumber" value={orderDetails.orderNumber} onChange={(e) => setOrderDetails({...orderDetails, orderNumber: e.target.value})} />
                  </div>
                  <div>
                    <Label htmlFor="date">日期</Label>
                    <Input id="date" type="date" value={orderDetails.date} readOnly />
                  </div>
                  <div>
                    <Label htmlFor="salesperson">销售人员</Label>
                    <Select value={orderDetails.salesperson} onValueChange={(value) => setOrderDetails({...orderDetails, salesperson: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择销售人员" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">选择销售人员</SelectItem>
                        {/* 添加销售人员选项 */}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="tagName">标签名（可选）</Label>
                    <Input id="tagName" value={orderDetails.tagName} onChange={(e) => setOrderDetails({...orderDetails, tagName: e.target.value})} />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>服务类型</Label>
                  <RadioGroup value={orderDetails.serviceType} onValueChange={(value) => setOrderDetails({...orderDetails, serviceType: value})} className="flex space-x-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="installation" id="installation" />
                      <Label htmlFor="installation">安装</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="delivery" id="delivery" />
                      <Label htmlFor="delivery">配送</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="pickup" id="pickup" />
                      <Label htmlFor="pickup">自取</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="shipping" id="shipping" />
                      <Label htmlFor="shipping">发货</Label>
                    </div>
                  </RadioGroup>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="needsMeasurement" checked={orderDetails.needsMeasurement} onCheckedChange={(checked) => setOrderDetails({...orderDetails, needsMeasurement: checked as boolean})} />
                  <Label htmlFor="needsMeasurement">需要测量</Label>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">客户信息</h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div>
                    <Label htmlFor="customerId">客户ID</Label>
                    <Input id="customerId" value={customerInfo.customerId} onChange={(e) => setCustomerInfo({...customerInfo, customerId: e.target.value})} />
                  </div>
                  <div>
                    <Label htmlFor="title">称谓</Label>
                    <Select value={customerInfo.title} onValueChange={(value) => setCustomerInfo({...customerInfo, title: value})}>
                      <SelectTrigger id="title">
                        <SelectValue placeholder="选择称谓" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mr">先生</SelectItem>
                        <SelectItem value="Mrs">女士</SelectItem>
                        <SelectItem value="Ms">小姐</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="firstName">名字</Label>
                    <Input id="firstName" value={customerInfo.firstName} onChange={(e) => setCustomerInfo({...customerInfo, firstName: e.target.value})} />
                  </div>
                  <div>
                    <Label htmlFor="lastName">姓氏</Label>
                    <Input id="lastName" value={customerInfo.lastName} onChange={(e) => setCustomerInfo({...customerInfo, lastName: e.target.value})} />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="address">地址</Label>
                    <Input id="address" value={customerInfo.address} onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})} />
                  </div>
                  <div>
                    <Label htmlFor="city">城市</Label>
                    <Input id="city" value={customerInfo.city} onChange={(e) => setCustomerInfo({...customerInfo, city: e.target.value})} />
                  </div>
                  <div>
                    <Label htmlFor="postalCode">邮政编码</Label>
                    <Input id="postalCode" value={customerInfo.postalCode} onChange={(e) => setCustomerInfo({...customerInfo, postalCode: e.target.value})} />
                  </div>
                  <div className="col-span-2 flex items-center space-x-2">
                    <Checkbox 
                      id="isApartment" 
                      checked={customerInfo.isApartment} 
                      onCheckedChange={(checked) => setCustomerInfo({...customerInfo, isApartment: checked as boolean})} 
                    />
                    <Label htmlFor="isApartment">是公寓</Label>
                  </div>
                  <div>
                    <Label htmlFor="homePhone">家庭电话</Label>
                    <Input id="homePhone" value={customerInfo.homePhone} onChange={(e) => setCustomerInfo({...customerInfo, homePhone: e.target.value})} />
                  </div>
                  <div>
                    <Label htmlFor="officePhone">办公电话</Label>
                    <Input id="officePhone" value={customerInfo.officePhone} onChange={(e) => setCustomerInfo({...customerInfo, officePhone: e.target.value})} />
                  </div>
                  <div>
                    <Label htmlFor="fax">传真</Label>
                    <Input id="fax" value={customerInfo.fax} onChange={(e) => setCustomerInfo({...customerInfo, fax: e.target.value})} />
                  </div>
                  <div>
                    <Label htmlFor="email">电子邮件</Label>
                    <Input id="email" type="email" value={customerInfo.email} onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})} />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">产品详情</h2>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>位置</TableHead>
                      <TableHead>供应商</TableHead>
                      <TableHead>宽度</TableHead>
                      <TableHead>长度</TableHead>
                      <TableHead>类型</TableHead>
                      <TableHead>图案</TableHead>
                      <TableHead>颜色</TableHead>
                      <TableHead>控制类型</TableHead>
                      <TableHead>B to B</TableHead>
                      <TableHead>链条控制</TableHead>
                      <TableHead>缝入重量</TableHead>
                      <TableHead>操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>{product.id}</TableCell>
                        <TableCell><Input value={product.location} onChange={(e) => handleProductChange(product.id, 'location', e.target.value)} /></TableCell>
                        <TableCell>
                          <Select value={product.supplier} onValueChange={(value) => handleProductChange(product.id, 'supplier', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="选择供应商" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">选择供应商</SelectItem>
                              {/* 添加更多供应商选项 */}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell><Input value={product.width} onChange={(e) => handleProductChange(product.id, 'width', e.target.value)} /></TableCell>
                        <TableCell><Input value={product.length} onChange={(e) => handleProductChange(product.id, 'length', e.target.value)} /></TableCell>
                        <TableCell>
                          <Select value={product.type} onValueChange={(value) => handleProductChange(product.id, 'type', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="选择类型" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">选择类型</SelectItem>
                              {/* 添加更多类型选项 */}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell><Input value={product.pattern} onChange={(e) => handleProductChange(product.id, 'pattern', e.target.value)} /></TableCell>
                        <TableCell><Input value={product.color} onChange={(e) => handleProductChange(product.id, 'color', e.target.value)} /></TableCell>
                        <TableCell>
                          <Select value={product.controlType} onValueChange={(value) => handleProductChange(product.id, 'controlType', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="选择控制类型" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">选择控制类型</SelectItem>
                              {/* 添加更多控制类型选项 */}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell><Checkbox checked={product.bToB} onCheckedChange={(checked) => handleProductChange(product.id, 'bToB', checked as boolean)} /></TableCell>
                        <TableCell><Checkbox checked={product.bChain} onCheckedChange={(checked) => handleProductChange(product.id, 'bChain', checked as boolean)} /></TableCell>
                        <TableCell><Checkbox checked={product.sewInWeight} onCheckedChange={(checked) => handleProductChange(product.id, 'sewInWeight', checked as boolean)} /></TableCell>
                        <TableCell><Button onClick={() => handleDeleteProduct(product.id)}>删除</Button></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <Button onClick={handleAddProduct} className="mt-2">添加产品</Button>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">财务信息</h2>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <Label htmlFor="originalPrice">原价</Label>
                    <Input 
                      id="originalPrice" 
                      value={financialInfo.originalPrice} 
                      onChange={(e) => setFinancialInfo({...financialInfo, originalPrice: parseFloat(e.target.value) || 0})} 
                    />
                  </div>
                  <div>
                    <Label htmlFor="discount">折扣</Label>
                    <Input 
                      id="discount" 
                      value={financialInfo.discount} 
                      onChange={(e) => setFinancialInfo({...financialInfo, discount: parseFloat(e.target.value) || 0})} 
                    />
                  </div>
                  <div>
                    <Label htmlFor="subtotal">小计</Label>
                    <Input id="subtotal" value={financialInfo.subtotal.toFixed(2)} readOnly />
                  </div>
                  <div>
                    <Label htmlFor="gst">GST</Label>
                    <Input id="gst" value={financialInfo.gst.toFixed(2)} readOnly />
                  </div>
                  <div>
                    <Label htmlFor="pst">PST</Label>
                    <Input id="pst" value={financialInfo.pst.toFixed(2)} readOnly />
                  </div>
                  <div>
                    <Label htmlFor="balanceDue">应付款余额</Label>
                    <Input id="balanceDue" value={financialInfo.balanceDue.toFixed(2)} readOnly />
                  </div>
                  <div className="col-span-3">
                    <Label htmlFor="total">总计</Label>
                    <Input id="total" value={financialInfo.total.toFixed(2)} readOnly className="font-bold" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">生产与安装</h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div>
                    <Label htmlFor="leadNumber">线索编号</Label>
                    <Input 
                      id="leadNumber" 
                      value={productionInfo.leadNumber} 
                      onChange={(e) => setProductionInfo({...productionInfo, leadNumber: e.target.value})}
                      placeholder="系统生成或手动输入"
                    />
                  </div>
                  <div>
                    <Label htmlFor="leadSource">线索来源</Label>
                    <Select 
                      value={productionInfo.leadSource} 
                      onValueChange={(value) => setProductionInfo({...productionInfo, leadSource: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="选择线索来源" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="website">网站咨询</SelectItem>
                        <SelectItem value="phone">电话咨询</SelectItem>
                        <SelectItem value="exhibition">展会</SelectItem>
                        <SelectItem value="referral">客户推荐</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="productionStatus">生产状态</Label>
                    <Input id="productionStatus" value={productionInfo.productionStatus} onChange={(e) => setProductionInfo({...productionInfo, productionStatus: e.target.value})} />
                  </div>
                  <div>
                    <Label htmlFor="installationDate">安装日期</Label>
                    <Input id="installationDate" type="date" value={productionInfo.installationDate} onChange={(e) => setProductionInfo({...productionInfo, installationDate: e.target.value})} />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="installer">安装人员</Label>
                    <Input id="installer" value={productionInfo.installer} onChange={(e) => setProductionInfo({...productionInfo, installer: e.target.value})} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
};