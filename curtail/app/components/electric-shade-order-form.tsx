import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, Plus, Save, Trash, Search, Printer, RefreshCw } from 'lucide-react';

const ElectricShadeOrderForm = () => {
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
          <CardTitle>电动窗帘订单系统</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-6">
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">订单信息</h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <div>
                    <Label htmlFor="leadNumber">Lead Number</Label>
                    <Input id="leadNumber" />
                  </div>
                  <div>
                    <Label htmlFor="orderNumber">订单号</Label>
                    <Input id="orderNumber" />
                  </div>
                  <div>
                    <Label htmlFor="orderDate">订单日期</Label>
                    <Input id="orderDate" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="deliveryDate">交货日期</Label>
                    <Input id="deliveryDate" type="date" />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="supplier">供应商</Label>
                    <Input id="supplier" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">客户信息</h2>
                <div className="space-y-2">
                  <div>
                    <Label htmlFor="customerName">客户名称</Label>
                    <Input id="customerName" />
                  </div>
                  <div>
                    <Label htmlFor="customerPhone">客户电话</Label>
                    <Input id="customerPhone" type="tel" />
                  </div>
                  <div>
                    <Label htmlFor="customerEmail">客户邮箱</Label>
                    <Input id="customerEmail" type="email" />
                  </div>
                  <div>
                    <Label htmlFor="customerAddress">客户地址</Label>
                    <Input id="customerAddress" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">电动窗帘详情</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="room">房间</Label>
                    <Select>
                      <SelectTrigger id="room">
                        <SelectValue placeholder="选择房间" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="livingRoom">客厅</SelectItem>
                        <SelectItem value="bedroom">卧室</SelectItem>
                        <SelectItem value="kitchen">厨房</SelectItem>
                        <SelectItem value="diningRoom">餐厅</SelectItem>
                        <SelectItem value="study">书房</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>安装类型</Label>
                    <RadioGroup defaultValue="内置" className="flex">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="内置" id="installType1" />
                        <Label htmlFor="installType1">内置</Label>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <RadioGroupItem value="外置" id="installType2" />
                        <Label htmlFor="installType2">外置</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div>
                    <Label htmlFor="fabric">面料</Label>
                    <Select>
                      <SelectTrigger id="fabric">
                        <SelectValue placeholder="选择面料" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cotton">棉</SelectItem>
                        <SelectItem value="polyester">聚酯纤维</SelectItem>
                        <SelectItem value="linen">亚麻</SelectItem>
                        <SelectItem value="silk">丝绸</SelectItem>
                        <SelectItem value="blackout">遮光面料</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="color">颜色</Label>
                    <Select>
                      <SelectTrigger id="color">
                        <SelectValue placeholder="选择颜色" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="white">白色</SelectItem>
                        <SelectItem value="beige">米色</SelectItem>
                        <SelectItem value="gray">灰色</SelectItem>
                        <SelectItem value="blue">蓝色</SelectItem>
                        <SelectItem value="green">绿色</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="width">宽度 (英寸)</Label>
                    <Input id="width" type="number" />
                  </div>
                  <div>
                    <Label htmlFor="length">长度 (英寸)</Label>
                    <Input id="length" type="number" />
                  </div>
                  <div>
                    <Label>控制类型</Label>
                    <RadioGroup defaultValue="遥控" className="flex">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="遥控" id="controlType1" />
                        <Label htmlFor="controlType1">遥控</Label>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <RadioGroupItem value="墙面开关" id="controlType2" />
                        <Label htmlFor="controlType2">墙面开关</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div>
                    <Label>控制位置</Label>
                    <RadioGroup defaultValue="左侧" className="flex">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="左侧" id="controlPosition1" />
                        <Label htmlFor="controlPosition1">左侧</Label>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <RadioGroupItem value="右侧" id="controlPosition2" />
                        <Label htmlFor="controlPosition2">右侧</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div>
                    <Label htmlFor="price">价格 (元)</Label>
                    <Input id="price" type="number" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">附加说明</h2>
                <Textarea id="additionalNotes" />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">生产与安装</h2>
                <div className="grid grid-cols-1 gap-y-2 text-sm">
                  <div>
                    <Label htmlFor="leadNumber">线索编号</Label>
                    <Input id="leadNumber" placeholder="系统生成或手动输入" />
                  </div>
                  <div>
                    <Label htmlFor="leadSource">线索来源</Label>
                    <Select>
                      <SelectTrigger id="leadSource">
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
                    <Input id="productionStatus" />
                  </div>
                  <div>
                    <Label htmlFor="installationDate">安装日期</Label>
                    <Input id="installationDate" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="installers">安装人员</Label>
                    <Select>
                      <SelectTrigger id="installers">
                        <SelectValue placeholder="选择安装人员" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="John">John</SelectItem>
                        <SelectItem value="Jane">Jane</SelectItem>
                        <SelectItem value="Mike">Mike</SelectItem>
                        <SelectItem value="Sarah">Sarah</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">财务信息</h2>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <Label htmlFor="originalPrice">原价</Label>
                    <Input id="originalPrice" type="number" />
                  </div>
                  <div>
                    <Label htmlFor="discount">折扣</Label>
                    <Input id="discount" type="number" />
                  </div>
                  <div>
                    <Label htmlFor="subtotal">小计</Label>
                    <Input id="subtotal" type="number" readOnly />
                  </div>
                  <div>
                    <Label htmlFor="gst">GST</Label>
                    <Input id="gst" type="number" readOnly />
                  </div>
                  <div>
                    <Label htmlFor="pst">PST</Label>
                    <Input id="pst" type="number" readOnly />
                  </div>
                  <div>
                    <Label htmlFor="balanceDue">应付款余额</Label>
                    <Input id="balanceDue" type="number" readOnly />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="total">总计</Label>
                    <Input id="total" type="number" readOnly className="font-bold" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ElectricShadeOrderForm;
