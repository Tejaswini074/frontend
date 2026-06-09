import { Order,Product} from "./index";

export interface DashboardResponse {
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  totalRevenue: number;
  pendingOrders: number;
  lowStockProducts: Product[];
  recentOrders: Order[];
}