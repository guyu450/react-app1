import { Table, Pagination } from 'antd';
import type { TableProps, PaginationProps } from 'antd';
import type { PaginationResult } from '@/types/order';

// 表格属性
interface PageTableProps<T> extends Omit<TableProps<T>, 'dataSource' | 'pagination'> {
  data: PaginationResult<T>;
  onPageChange: (page: number, pageSize: number) => void;
}
const PageTable = <T,>({ 
  data, 
  onPageChange, 
  ...props 
}: PageTableProps<T>) => {
  // 分页变更处理
  const handlePaginationChange: PaginationProps['onChange'] = (page, pageSize) => {
    onPageChange(page, pageSize);
  };
  return (
    <div className="page-table">
      <Table
        {...props}
        dataSource={data.list}
        rowKey="id"
        pagination={false}
        scroll={{ x: 'max-content' }}
      />
      
      <div className="table-pagination" style={{ marginTop: 16, textAlign: 'right' }}>
        <Pagination
          current={data.page}
          pageSize={data.pageSize}
          total={data.total}
          onChange={handlePaginationChange}
          showSizeChanger
          showQuickJumper
          showTotal={(total) => `共 ${total} 条记录`}
        />
      </div>
    </div>
  );
};

export default PageTable;