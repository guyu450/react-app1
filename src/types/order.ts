// 分页参数
export interface PaginationParams {
  page: number;
  pageSize: number;
}

// 分页结果
export interface PaginationResult<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// 订单查询参数
export interface OrderQueryParams extends PaginationParams {
  lessor?: string;
  funder?: string;
  asset?: string;
  vin?: string;
  orderStatus?: string;
  startTime?: string;
  endTime?: string;
}

// 订单信息
export interface Order {
  id: string;
  orderInfo: {
    company: string;
    financeOrderNo: string;
    tradeOrderNo: string;
    orderCode: string;
  };
  vehicleInfo: {
    name: string;
    model: string;
  };
  customerInfo: {
    name: string;
    phone: string;
  };
  financeProduct: {
    code: string;
    funder: string;
    asset: string;
  };
  billStatus: string;
  orderNode: {
    status: string;
    createTime: string;
    updateTime: string;
  };
}