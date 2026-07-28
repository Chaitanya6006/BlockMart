export const OrderStatus = {
  Created: 0,
  Paid: 1,
  Shipped: 2,
  Delivered: 3,
  Completed: 4,
  Disputed: 5,
  Refunded: 6,
} as const;

export type OrderStatus =
  (typeof OrderStatus)[keyof typeof OrderStatus];

export interface Order {
  id: bigint;
  productId: bigint;

  buyer: string;
  seller: string;

  quantity: bigint;
  totalPrice: bigint;

  status: OrderStatus;

  paymentReleased: boolean;
}