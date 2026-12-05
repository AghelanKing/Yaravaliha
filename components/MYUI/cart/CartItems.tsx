import { getCartItems } from "@/lib/data";
import { formatToman } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, ArrowLeft, Package, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import NoData from "../NoData";
import Modal, { ModalOpen, ModalWindow } from "../Modal";
import DeleteAllCartItem from "./DeleteCartAllItems";
import ChangeQuantityCartItem from "./ChangeQuantity";

type CartItemsType = Awaited<ReturnType<typeof getCartItems>>;
type CartItemProps = {
  item: CartItemsType[number];
};

async function CartItems() {
  const cartItems = await getCartItems();

  const validItems = cartItems.filter((item) => item.product);

  const totalQuantity = validItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const totalPrice = validItems.reduce(
    (total, item) => total + item.product!.price * item.quantity,
    0,
  );

  const hasStockIssue = validItems.some(
    (item) => item.product!.stock_quantity < item.quantity,
  );

  const canCheckout = validItems.length > 0 && !hasStockIssue;

  if (!validItems.length) {
    return (
      <NoData
        title="سبد خریدت خالیه"
        message="هنوز محصولی به سبد خریدت اضافه نکردی."
        Icon={ShoppingBag}
        className="mx-auto w-full max-w-md rounded-xl border border-border py-12"
      >
        <Link
          href="/products"
          className="mt-6 flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          مشاهده محصولات
          <ArrowLeft className="size-4" />
        </Link>
      </NoData>
    );
  }

  return (
    <div className="flex w-full flex-col gap-5 lg:flex-row lg:items-start">
      <section className="w-full min-w-0 lg:w-[70%]">
        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card px-4 sm:px-6">
          <div className="mb-4 flex items-center justify-between border-none my-4">
            <div>
              <h2 className="text-xl font-bold">سبد خرید</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {totalQuantity} عدد محصول در سبد خرید
              </p>
            </div>

            <Modal>
              <ModalOpen opens="deleteAllCartItems">
                <Button variant="destructive" className="py-5">
                  <Trash />
                  حذف همه
                </Button>
              </ModalOpen>

              <ModalWindow name="deleteAllCartItems">
                <DeleteAllCartItem />
              </ModalWindow>
            </Modal>
          </div>

          {validItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
      </section>

      <div className="w-full rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-24 lg:w-[30%]">
        <h3 className="text-lg font-bold">خلاصه سفارش</h3>

        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">تعداد محصولات</span>
          <span className="font-semibold">{totalQuantity} عدد</span>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">جمع محصولات</span>
          <span className="font-semibold">{formatToman(totalPrice)}</span>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">هزینه ارسال</span>
          <span className="text-xs font-medium text-primary">در مرحله بعد</span>
        </div>

        <div className="my-5 border-t border-dashed border-border" />

        <div className="flex items-start justify-between gap-2">
          <span className="text-sm font-bold">مبلغ قابل پرداخت</span>
          <div className="text-left">
            <p className="text-xl font-extrabold text-primary">
              {formatToman(totalPrice)}
            </p>
          </div>
        </div>

        {hasStockIssue && (
          <div className="mt-4 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-xs leading-6 text-destructive">
            موجودی بعضی از محصولات سبد خرید کافی نیست. لطفاً تعداد آن‌ها را
            اصلاح یا محصولات ناموجود را حذف کنید.
          </div>
        )}

        <div className="mt-4 flex gap-2 rounded-xl bg-primary/5 p-3 text-xs leading-6 text-muted-foreground">
          <Package className="mt-1 size-4 shrink-0 text-primary" />
          هزینه ارسال پس از ثبت آدرس در مرحله بعد مشخص می‌شود.
        </div>

        {canCheckout ? (
          <Link
            href="/checkout"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
          >
            ادامه فرایند خرید
            <ArrowLeft className="size-4" />
          </Link>
        ) : (
          <Button
            type="button"
            disabled
            className="mt-5 w-full cursor-not-allowed py-6"
          >
            ابتدا مشکل موجودی محصولات را برطرف کنید
          </Button>
        )}

        <Link
          href="/products"
          className="mt-3 block text-center text-sm text-muted-foreground transition hover:text-primary"
        >
          بازگشت به محصولات
        </Link>
      </div>
    </div>
  );
}

function CartItem({ item }: CartItemProps) {
  const product = item.product;

  if (!product) return null;

  const isOutOfStock = product.stock_quantity === 0;
  const hasInsufficientStock = product.stock_quantity < item.quantity;

  return (
    <div className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:gap-7">
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square w-full shrink-0 overflow-hidden rounded-2xl bg-muted sm:size-44 lg:size-48"
      >
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.image_alt || product.name}
            fill
            sizes="(max-width: 640px) 100vw, 192px"
            className="object-cover transition duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <Package className="size-12" />
          </div>
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <Link href={`/products/${product.id}`}>
          <h3 className="text-lg font-bold transition hover:text-primary lg:text-xl">
            {product.name}
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-7 text-muted-foreground lg:text-base">
            {product.short_description}
          </p>
        </Link>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-base font-bold text-primary lg:text-lg">
            {formatToman(product.price)}
          </span>
          <span className="text-xs text-muted-foreground">قیمت هر عدد</span>
        </div>

        {isOutOfStock ? (
          <p className="text-sm font-semibold text-destructive">
            این محصول ناموجود شده است.
          </p>
        ) : hasInsufficientStock ? (
          <p className="text-sm font-semibold text-destructive">
            فقط {product.stock_quantity} عدد از این محصول موجود است. لطفاً تعداد
            را اصلاح کنید.
          </p>
        ) : (
          <p className="text-sm font-medium text-primary">موجود در انبار</p>
        )}
      </div>

      <div className="flex flex-wrap flex-row items-center justify-between gap-5 border-t border-border pt-5 sm:w-52 sm:shrink-0 sm:flex-col sm:items-end sm:justify-center sm:border-0 sm:pt-0">
        <div className="text-left">
          <p className="text-sm text-muted-foreground">قیمت کل</p>
          <p className="mt-2 text-xl font-extrabold text-primary lg:text-2xl">
            {formatToman(product.price * item.quantity)}
          </p>
        </div>

        <ChangeQuantityCartItem
          key={`${item.id}-${item.quantity}`}
          productId={product.id}
          defultQuantity={item.quantity}
          stock_quantity={item.product?.stock_quantity}
        />
      </div>
    </div>
  );
}

export default CartItems;
