import React from 'react';
import { Card, Layout } from 'antd';
import { useOrders } from '@/hooks/useOrder';
import SearchForm from '@/components/common/SearchForm';
import PageTable from '@/components/common/PageTable';
import type { Order } from '@/types/order';

const { Content } = Layout;

const OrderList: React.FC = () => {
  const { loading, orderData, handlePageChange, handleSearch } = useOrders();
  console.log("=== orderList =====", loading, orderData);
  console.log(" local data:", localStorage.getItem('token'), localStorage.getItem('user'));
  // 表格列定义
  const columns = [
    {
      title: '订单信息',
      dataIndex: 'orderInfo',
      render: (info: Order['orderInfo']) => (
        <div style={{ whiteSpace: 'pre-line' }}>
          {info.company}
          金融订单号: {info.financeOrderNo}
          {info.tradeOrderNo}
          {info.orderCode && `号: ${info.orderCode}`}
        </div>
      ),
    },
    {
      title: '车辆信息',
      dataIndex: 'vehicleInfo',
      render: (info: Order['vehicleInfo']) => (
        <div>
          {info.name || '-'}
          {info.model && <div>{info.model}</div>}
        </div>
      ),
    },
    {
      title: '客户信息',
      dataIndex: 'customerInfo',
      render: (info: Order['customerInfo']) => (
        <div>
          <div>{info.name}</div>
          <div>{info.phone}</div>
        </div>
      ),
    },
    {
      title: '资金产品',
      dataIndex: 'financeProduct',
      render: (info: Order['financeProduct']) => (
        <div style={{ whiteSpace: 'pre-line' }}>
          {info.code || '-'}
          {info.funder && `资金方: ${info.funder}`}
          {info.asset && `资产方: ${info.asset}`}
        </div>
      ),
    },
    {
      title: '订单状态',
      dataIndex: ['orderNode', 'status'],
    },
    {
      title: '操作',
      render: (_: unknown, record: Order) => (
        <a href={`#/orders/${record.id}`}>详情</a>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content style={{ padding: '24px' }}>
        <Card title="金融交易订单列表" variant="outlined">
          <SearchForm onSearch={handleSearch} />
          <PageTable
            data={orderData}
            columns={columns}
            loading={loading}
            onPageChange={handlePageChange}
          />
        </Card>
      </Content>
    </Layout>
  );
};

export default OrderList;