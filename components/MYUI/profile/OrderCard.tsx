import Image from "next/image";
import Link from "next/link";
import { TbChevronLeft } from "react-icons/tb";
import { formatPersianDate, formatToman } from "@/lib/utils";
import { getOrderItemViews } from "./order-images";
import { getOrderStatusGif, getOrderStatusMeta } from "./order-status";
import type { OrderData } from "./order-status";
import { Button } from "@/components/ui/button";

type OrderCardProps = {
  order: OrderData;
  href?: string;
};

const quantityFormatter = new Intl.NumberFormat("fa-IR");

async function OrderCard({ order, href }: OrderCardProps) {
  const status = getOrderStatusMeta(order.status);
  const items = await getOrderItemViews(order.order_items);
  const detailsHref = href ?? `/profile/order/${order.id}`;

  return (
    <article
      id={`order-${order.id}`}
      className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-soft"
    >
      <Link href={detailsHref}>
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm font-bold sm:text-base">
              سفارش #{order.id.slice(0, 8)}
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              {formatPersianDate(order.created_at)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-primary">
              {status.title}
            </span>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getOrderStatusGif(order.status)}
              alt={status.title}
              className="size-9 shrink-0 object-contain"
            />
          </div>
        </header>

        <ul className="space-y-3">
          {items.map(({ item, imageUrl, imageAlt }) => (
            <li key={item.id} className="flex items-center gap-3">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                {imageUrl && (
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium sm:text-sm">
                  {item.product_name}
                </p>

                <p className="mt-0.5 text-xs text-muted-foreground">
                  تعداد: {quantityFormatter.format(item.quantity)}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 mt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-muted-foreground">مبلغ نهایی</span>

            <span className="text-sm font-bold text-primary">
              {formatToman(order.total)}
            </span>
          </div>

          <Button className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-primary! bg-primary/10 transition-colors! hover:bg-primary/30 cursor-pointer!">
            مشاهده جزئیات
            <TbChevronLeft aria-hidden className="size-4" />
          </Button>
        </footer>
      </Link>
    </article>
  );
}

export default OrderCard;
