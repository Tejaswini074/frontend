export type RecentOrder = {
  id: number;
  orderId: string;
  customer: string;
  total: number;
  status: string;
};

export type LowStockProduct = {
  id: number;
  name: string;
  stock: number;
};

export type DashboardResponse = {
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  totalRevenue: number;
  pendingOrders: number;
  lowStockProducts: LowStockProduct[];
  recentOrders: RecentOrder[];
};