// types/index.ts

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  discount: number;
  stock: number;
  imageUrl: string;
  description: string;
}

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: number;
  orderId: string;
  customer: string;
  status: string;
  total: number;
  paymentMethod: string;
  address: string;
  items: OrderItem[];
}