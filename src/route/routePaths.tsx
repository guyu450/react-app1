import Login from "@/pages/Login";
import OrderList from "@/components/common/OrderList";

export interface PerPath {
  path: string;
  component: React.ReactElement
  needAuth: boolean;
  roles?: string[];
};


export const routePaths: PerPath[] = [
  { path: '/login', component: <Login/>,needAuth: false },
  { path: '/orderList', component: <OrderList/>, needAuth: true }
]