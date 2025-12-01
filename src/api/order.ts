import api from '@/utils/request';

import type { OrderQueryParams, PaginationResult, Order } from '@/types/order';

/**
 * 获取订单列表
 */
export const getOrderList = (params: OrderQueryParams) => {
  return api.get<PaginationResult<Order>>('/orders', { params });
};

/**
 * 获取订单详情
 */
export const getOrderDetail = (id: string) => {
  return api.get<Order>(`/orders/${id}`);
};