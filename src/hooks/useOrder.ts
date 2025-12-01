import { useState, useEffect, useCallback } from 'react';
import { getOrderList } from '@/api/order';
import type { Order, OrderQueryParams, PaginationResult } from '@/types/order';

export const useOrders = () => {
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState<PaginationResult<Order>>({
    list: [],
    total: 0,
    page: 1,
    pageSize: 10,
    totalPages: 0,
  });
  console.log("=== useOrders =====", loading, orderData);
  // 获取订单列表
  const fetchOrders = useCallback(async (params: OrderQueryParams) => {
    try {
      setLoading(true);
      console.log("=== fetchOrders params =====", params);
      const response = await getOrderList(params);
      console.log("=== fetchOrders response.data =====", response);
      setOrderData(response);
    } catch (error) {
      console.error('获取订单失败:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // 分页变更
  const handlePageChange = (page: number, pageSize: number) => {
    fetchOrders({ ...orderData, page, pageSize });
  };

  // 搜索查询
  const handleSearch = (params: OrderQueryParams) => {
    fetchOrders({ ...params, page: 1 }); // 重置到第一页
  };

  // 初始加载
  useEffect(() => {
    console.log("=== useOrders, useEffect =====");
    fetchOrders({ page: 1, pageSize: 10 });
  }, []);

  return {
    loading,
    orderData,
    fetchOrders,
    handlePageChange,
    handleSearch,
  };
};