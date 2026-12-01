import type { OrderProps } from "@/lib/difintions";

export type OrderData = OrderProps["order"];
export type OrderItemData = OrderData["order_items"][number];

export type OrderStatus =
  | "pending_payment"
  | "processing"
  | "shipped"
  | "delivered"
  | "failed"
  | "cancelled"
  | "refunded";

export type OrderStatusMeta = {
  title: string;
  gif: string;
  description: string;
};

const ORDER_STATUS_META: Record<OrderStatus, OrderStatusMeta> = {
  pending_payment: {
    title: "در انتظار پرداخت",
    gif: "pay-per-click.gif",
    description: "لطفاً پرداخت سفارش خود را تکمیل کنید.",
  },
  processing: {
    title: "در حال بسته‌بندی",
    gif: "packing.gif",
    description: "سفارش شما در حال آماده‌سازی است.",
  },
  shipped: {
    title: "در حال ارسال",
    gif: "delivery-truck.gif",
    description: "سفارش شما به شرکت حمل‌ونقل تحویل داده شده است.",
  },
  delivered: {
    title: "تحویل داده شده",
    gif: "delivery-service.gif",
    description: "سفارش شما با موفقیت تحویل داده شده است.",
  },
  failed: {
    title: "پرداخت ناموفق",
    gif: "delivery.gif",
    description: "پرداخت سفارش شما ناموفق بوده است.",
  },
  cancelled: {
    title: "سفارش لغو شده",
    gif: "delivery.gif",
    description: "این سفارش لغو شده است.",
  },
  refunded: {
    title: "وجه برگشت داده شده",
    gif: "cashback.gif",
    description: "مبلغ سفارش به شما بازگردانده شده است.",
  },
};

const FALLBACK_STATUS_META: OrderStatusMeta = {
  title: "وضعیت نامشخص",
  gif: "delivery.gif",
  description: "وضعیت سفارش مشخص نیست.",
};

function isOrderStatus(status: string): status is OrderStatus {
  return Object.prototype.hasOwnProperty.call(ORDER_STATUS_META, status);
}

export function getOrderStatusMeta(status: string): OrderStatusMeta {
  return isOrderStatus(status)
    ? ORDER_STATUS_META[status]
    : FALLBACK_STATUS_META;
}

export function getOrderStatusGif(status: string): string {
  return `/images/orders/${getOrderStatusMeta(status).gif}`;
}
