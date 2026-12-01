import { Button } from "@/components/ui/button";
import { formatToman } from "@/lib/utils";
import { HiOutlineShieldCheck } from "react-icons/hi";
import AddToCardButton from "./AddToCardButton";

function PurchaseCard({
  stock_quantity,
  price,
  userId,
  productId,
  isAddToCart,
  defultQuantity,
}: {
  stock_quantity: number;
  price: string | number;
  userId?: string;
  productId?: string;
  isAddToCart: boolean;
  defultQuantity: number;
}) {
  return (
    <div className="w-full max-w-92.5 rounded-xl border border-border bg-card p-4 shadow-lg shadow-primary/30">
      <p className="mb-8 flex items-center gap-2 text-xs text-muted-foreground">
        <HiOutlineShieldCheck className="text-lg text-primary" />
        تضمین کیفیت و پشتیبانی قبل از خرید
      </p>

      {stock_quantity > 0 && (
        <span className="text-sm text-gray-400">قیمت محصول: </span>
      )}

      <h2
        className={`mt-2 text-2xl font-bold text-primary ${stock_quantity <= 0 ? "text-muted-foreground!" : ""}`}
      >
        {stock_quantity <= 0 ? "ناموجود" : formatToman(price)}
      </h2>

      {stock_quantity <= 0 ? (
        <Button
          disabled
          className="mt-6 w-full py-6 text-lg"
          variant="secondary"
        >
          متأسفیم، موجودی ندارد
        </Button>
      ) : (
        <AddToCardButton
          stock_quantity={stock_quantity}
          isAddToCart={isAddToCart}
          userId={userId}
          productId={productId}
          defultQuantity={defultQuantity}
        />
      )}
    </div>
  );
}

export default PurchaseCard;
