import React, { useState } from 'react';
import { Space, Button, Select, Input, DatePicker } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { RangePickerProps } from 'antd/es/date-picker';
import type { OrderQueryParams } from '@/types/order';

// 搜索表单属性
interface SearchFormProps {
  initialValues?: Partial<OrderQueryParams>;
  onSearch: (params: OrderQueryParams) => void;
}

const { Option } = Select;
const { RangePicker } = DatePicker;

const SearchForm: React.FC<SearchFormProps> = ({ initialValues, onSearch }) => {
  const [formData, setFormData] = useState<Partial<OrderQueryParams>>({
    page: 1,
    pageSize: 10,
    ...initialValues,
  });

  // 重置表单
  const handleReset = () => {
    setFormData({
      page: 1,
      pageSize: 10,
    });
  };

  // 搜索提交
  const handleSubmit = () => {
    onSearch(formData as OrderQueryParams);
  };

  // 监听表单变更
  const handleChange = (key: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // 日期范围变更
  const handleDateChange: RangePickerProps['onChange'] = (dates) => {
    if (dates && dates[0] && dates[1]) {
      handleChange('startTime', dates[0].format('YYYY-MM-DD HH:mm:ss'));
      handleChange('endTime', dates[1].format('YYYY-MM-DD HH:mm:ss'));
    } else {
      handleChange('startTime', undefined);
      handleChange('endTime', undefined);
    }
  };

  return (
    <div className="search-form">
      <Space size={16} wrap style={{ marginBottom: 16 }}>
        <Select
          placeholder="融租方"
          style={{ width: 180 }}
          value={formData.lessor}
          onChange={(value) => handleChange('lessor', value)}
        />
        <Select
          placeholder="资金方"
          style={{ width: 180 }}
          value={formData.funder}
          onChange={(value) => handleChange('funder', value)}
        />
        <Select
          placeholder="资产方"
          style={{ width: 180 }}
          value={formData.asset}
          onChange={(value) => handleChange('asset', value)}
        />
        <Input
          placeholder="VIN"
          style={{ width: 180 }}
          value={formData.vin}
          onChange={(e) => handleChange('vin', e.target.value)}
        />
        <Select
          placeholder="订单状态"
          style={{ width: 180 }}
          value={formData.orderStatus}
          onChange={(value) => handleChange('orderStatus', value)}
        >
          <Option value="风控预审已通过">风控预审已通过</Option>
          <Option value="待创建">待创建</Option>
        </Select>
        <RangePicker
          placeholder={['开始时间', '结束时间']}
          style={{ width: 300 }}
          onChange={handleDateChange}
        />
      </Space>

      <Space>
        <Button 
          icon={<ReloadOutlined />} 
          onClick={handleReset}
        >
          重置
        </Button>
        <Button 
          type="primary" 
          icon={<SearchOutlined />} 
          onClick={handleSubmit}
        >
          查询
        </Button>
      </Space>
    </div>
  );
};

export default SearchForm;