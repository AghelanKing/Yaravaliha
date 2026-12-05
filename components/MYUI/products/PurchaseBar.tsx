"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn, formatToman } from "@/lib/utils";
import AddToCardButton from "./AddToCardButton";

function PurchaseBar({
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
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");

    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => setIsHidden(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.01 },
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const isOutOfStock = stock_quantity <= 0;

  return (
    <div
      aria-hidden={isHidden || undefined}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] backdrop-blur transition-transform duration-300 xl:hidden",
        isHidden && "translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-xl items-center gap-3 px-4 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+0.625rem)]">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] text-muted-foreground">
            {isOutOfStock ? "وضعیت محصول" : "قیمت محصول"}
          </p>

          <p
            className={cn(
              "truncate text-base font-extrabold",
              isOutOfStock ? "text-muted-foreground" : "text-primary",
            )}
          >
            {isOutOfStock ? "ناموجود" : formatToman(price)}
          </p>
        </div>

        <div className="w-1/2 max-w-56 shrink-0">
          {isOutOfStock ? (
            <Button
              disabled
              variant="secondary"
              className="w-full py-2.5 text-sm"
            >
              ناموجود
            </Button>
          ) : (
            <AddToCardButton
              stock_quantity={stock_quantity}
              isAddToCart={isAddToCart}
              userId={userId}
              productId={productId}
              defultQuantity={defultQuantity}
              variant="bar"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default PurchaseBar;
