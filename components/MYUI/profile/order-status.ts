import type { OrderProps } from "@/lib/difintions";

export type OrderData = OrderProps["order"];
export type OrderItemData = OrderData["order_items"][number];

export const ORDER_STATUSES = [
  "pending_payment",
  "processing",
  "shipped",
  "delivered",
  "failed",
  "cancelled",
  "refunded",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const FINAL_ORDER_STATUSES: readonly OrderStatus[] = [
  "delivered",
  "failed",
  "cancelled",
  "refunded",
];

const CUSTOMER_CANCELLABLE_STATUSES: readonly OrderStatus[] = ["processing"];

// انتقال pending_payment → processing فقط توسط سیستم پرداخت انجام می‌شود.
// وضعیت refunded هم تا زمانی که بازپرداخت واقعی انجام نشده، از این مسیر قابل ثبت نیست.
const ADMIN_ALLOWED_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  pending_payment: ["cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  failed: [],
  cancelled: [],
  refunded: [],
};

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

export function isOrderStatus(status: string): status is OrderStatus {
  return Object.prototype.hasOwnProperty.call(ORDER_STATUS_META, status);
}

export function isFinalOrderStatus(status: string): boolean {
  return isOrderStatus(status) && FINAL_ORDER_STATUSES.includes(status);
}

export function canCustomerCancelOrder(status: string): boolean {
  return (
    isOrderStatus(status) && CUSTOMER_CANCELLABLE_STATUSES.includes(status)
  );
}

export function getAdminAllowedTransitions(
  status: string,
): readonly OrderStatus[] {
  return isOrderStatus(status) ? ADMIN_ALLOWED_TRANSITIONS[status] : [];
}

export function canAdminCancelOrder(status: string): boolean {
  return getAdminAllowedTransitions(status).includes("cancelled");
}

// وضعیت‌هایی که ادمین می‌تواند بدون لغو، به آن‌ها تغییر دهد.
export function getAdminStatusTransitions(
  status: string,
): readonly OrderStatus[] {
  return getAdminAllowedTransitions(status).filter(
    (nextStatus) => nextStatus !== "cancelled",
  );
}

export function canAdminChangeOrderStatus(
  currentStatus: string,
  nextStatus: string,
): nextStatus is OrderStatus {
  return (
    isOrderStatus(nextStatus) &&
    getAdminAllowedTransitions(currentStatus).includes(nextStatus)
  );
}

const TRANSITION_ACTION_LABELS: Partial<Record<OrderStatus, string>> = {
  shipped: "ثبت وضعیت ارسال",
  delivered: "ثبت وضعیت تحویل",
};

export function getOrderStatusActionLabel(status: OrderStatus): string {
  return TRANSITION_ACTION_LABELS[status] ?? "تغییر وضعیت سفارش";
}

export function getOrderStatusMeta(status: string): OrderStatusMeta {
  return isOrderStatus(status)
    ? ORDER_STATUS_META[status]
    : FALLBACK_STATUS_META;
}

export function getOrderStatusGif(status: string): string {
  return `/images/orders/${getOrderStatusMeta(status).gif}`;
}
