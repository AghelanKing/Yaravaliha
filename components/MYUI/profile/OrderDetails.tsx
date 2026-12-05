import Image from "next/image";
import { formatPersianDate, formatToman } from "@/lib/utils";
import { getOrderItemViews } from "./order-images";
import OrderActions from "./OrderActions";
import { getOrderStatusGif, getOrderStatusMeta } from "./order-status";
import type { OrderData } from "./order-status";

type OrderDetailsProps = {
  order: OrderData;
  isAdmin?: boolean;
};

const quantityFormatter = new Intl.NumberFormat("fa-IR");

async function OrderDetails({ order, isAdmin = false }: OrderDetailsProps) {
  const status = getOrderStatusMeta(order.status);
  const items = await getOrderItemViews(order.order_items);

  return (
    <article className="flex w-full flex-col gap-6 rounded-2xl border border-border bg-card p-5 shadow-sm">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold sm:text-xl">
            سفارش #{order.id.slice(0, 8)}
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            تاریخ ثبت سفارش: {formatPersianDate(order.created_at)}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="max-w-60">
            <span className="inline-flex rounded-full border border-primary/30 px-3 py-1 text-sm font-semibold text-primary">
              {status.title}
            </span>

            <p className="mt-1 text-xs leading-6 text-muted-foreground">
              {status.description}
            </p>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getOrderStatusGif(order.status)}
            alt={status.title}
            className="size-16 shrink-0 object-contain"
          />
        </div>
      </header>

      <OrderActions
        orderId={order.id}
        status={order.status}
        isAdmin={isAdmin}
      />

      <section className="space-y-3">
        <h3 className="text-sm font-bold">محصولات سفارش</h3>

        <div className="space-y-3">
          {items.map(({ item, imageUrl, imageAlt }) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center gap-3 rounded-xl border border-border p-3 sm:flex-nowrap sm:gap-4"
            >
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-[10px] text-muted-foreground">
                    بدون تصویر
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-sm font-semibold wrap-break-word">
                  {item.product_name}
                </p>

                <p className="text-xs text-muted-foreground">
                  قیمت واحد: {formatToman(item.unit_price)}
                </p>

                <p className="text-xs text-muted-foreground">
                  تعداد: {quantityFormatter.format(item.quantity)}
                </p>
              </div>

              <div className="w-full shrink-0 text-left sm:w-auto">
                <p className="text-xs text-muted-foreground">جمع</p>

                <p className="text-sm font-bold">{formatToman(item.line_total)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-2 rounded-xl bg-muted/40 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">مبلغ محصولات</span>

          <span className="font-medium">{formatToman(order.subtotal)}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">هزینه ارسال</span>

          <span className="font-medium">{formatToman(order.shipping_cost)}</span>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-2 text-sm">
          <span className="font-bold">مبلغ نهایی</span>

          <span className="font-bold text-primary">{formatToman(order.total)}</span>
        </div>
      </section>

      <section className="space-y-3 border-t border-border pt-4">
        <h3 className="text-sm font-bold">اطلاعات گیرنده</h3>

        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border p-3">
            <dt className="text-xs text-muted-foreground">نام گیرنده</dt>

            <dd className="mt-1 text-sm font-medium">{order.recipient_name}</dd>
          </div>

          <div className="rounded-xl border border-border p-3">
            <dt className="text-xs text-muted-foreground">شماره تماس</dt>

            <dd className="mt-1 text-sm font-medium">{order.phone}</dd>
          </div>

          <div className="rounded-xl border border-border p-3">
            <dt className="text-xs text-muted-foreground">استان و شهر</dt>

            <dd className="mt-1 text-sm font-medium">
              {order.province}، {order.city}
            </dd>
          </div>

          <div className="rounded-xl border border-border p-3">
            <dt className="text-xs text-muted-foreground">کد پستی</dt>

            <dd className="mt-1 text-sm font-medium">{order.postal_code}</dd>
          </div>

          <div className="rounded-xl border border-border p-3 sm:col-span-2">
            <dt className="text-xs text-muted-foreground">آدرس کامل</dt>

            <dd className="mt-1 text-sm leading-7">{order.address}</dd>
          </div>
        </dl>
      </section>
    </article>
  );
}

export default OrderDetails;
