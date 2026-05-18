import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Address, PaymentMethod } from '../data/mockData';
import { CartItem } from './CartContext';

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'in_transit' | 'delivered';

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  address: Address;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  estimatedTime: number; // em minutos
  placedAt: Date;
  couponCode?: string;
}

interface OrderContextType {
  currentOrder: Order | null;
  createOrder: (
    restaurantId: string,
    restaurantName: string,
    items: CartItem[],
    address: Address,
    paymentMethod: PaymentMethod,
    subtotal: number,
    deliveryFee: number,
    discount: number,
    couponCode?: string
  ) => void;
  updateOrderStatus: (status: OrderStatus) => void;
  clearOrder: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  const createOrder = (
    restaurantId: string,
    restaurantName: string,
    items: CartItem[],
    address: Address,
    paymentMethod: PaymentMethod,
    subtotal: number,
    deliveryFee: number,
    discount: number,
    couponCode?: string
  ) => {
    const order: Order = {
      id: `ORD-${Date.now()}`,
      restaurantId,
      restaurantName,
      items,
      subtotal,
      deliveryFee,
      discount,
      total: subtotal + deliveryFee - discount,
      address,
      paymentMethod,
      status: 'pending',
      estimatedTime: 40,
      placedAt: new Date(),
      couponCode,
    };

    setCurrentOrder(order);
  };

  const updateOrderStatus = (status: OrderStatus) => {
    if (currentOrder) {
      setCurrentOrder({ ...currentOrder, status });
    }
  };

  const clearOrder = () => {
    setCurrentOrder(null);
  };

  return (
    <OrderContext.Provider
      value={{
        currentOrder,
        createOrder,
        updateOrderStatus,
        clearOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within OrderProvider');
  }
  return context;
};
