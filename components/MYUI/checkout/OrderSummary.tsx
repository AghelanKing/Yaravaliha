import { formatToman } from "@/lib/utils";
import Image from "next/image";

type CartItem = {
  id: string;
  quantity: number;
  created_at: string;
  product: {
    id: string;
    name: string;
    price: number;
    short_description: string | null;
    stock_quantity: number;
    image_url: string | null;
    image_alt: string;
  } | null;
};

function OrderSummary({ cartItems }: { cartItems: CartItem[] }) {
  const validItems = cartItems.filter((item) => item.product);

  const subtotal = validItems.reduce(
    (total, item) => total + item.product!.price * item.quantity,
    0,
  );

  const shippingCost = 150000;
  const total = subtotal + shippingCost;

  return (
    <aside className="rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-6">
      <h2 className="text-lg font-bold mb-6">خلاصه سفارش</h2>

      <div className="flex flex-col gap-5">
        {validItems.map((item) => {
          const product = item.product!;

          return (
            <div key={item.id} className="flex gap-3">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                {product.image_url && (
                  <Image
                    src={product.image_url}
                    alt={product.image_alt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-semibold text-sm wrap-break-word">
                  {product.name}
                </p>

                <p className="text-sm text-muted-foreground mt-1">
                  تعداد: {new Intl.NumberFormat("fa-IR").format(item.quantity)}
                </p>

                <p className="text-sm font-semibold mt-1">
                  {formatToman(product.price * item.quantity)}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-border my-5" />

      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">جمع محصولات</span>
        <span className="font-semibold">{formatToman(subtotal)}</span>
      </div>

      <div className="flex justify-between text-sm mt-4">
        <span className="text-muted-foreground">هزینه ارسال</span>
        <span className="font-semibold">{formatToman(shippingCost)}</span>
      </div>

      <div className="border-t border-border my-5" />

      <div className="flex justify-between items-center gap-3">
        <span className="font-bold">مبلغ نهایی</span>
        <span className="text-lg font-bold text-primary">
          {formatToman(total)}
        </span>
      </div>
    </aside>
  );
}

export default OrderSummary;
