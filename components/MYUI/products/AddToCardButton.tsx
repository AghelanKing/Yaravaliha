"use client";

import { addToCart } from "@/app/actions/cart";
import { Button } from "@/components/ui/button";
import { useActionToast } from "@/hooks/useActionToast";
import Link from "next/link";
import { useActionState } from "react";
import ChangeQuantity from "./ChangeQuantity";

type CartState = {
  message: string;
  success: boolean;
};

function AddToCardButton({
  userId,
  productId,
  isAddToCart,
  defultQuantity,
  stock_quantity,
  variant = "card",
}: {
  userId?: string;
  productId?: string;
  isAddToCart: boolean;
  defultQuantity: number;
  stock_quantity: number;
  variant?: "card" | "bar";
}) {
  const isBar = variant === "bar";
  const initialState: CartState = {
    message: "",
    success: false,
  };

  const [state, formAction, isPending] = useActionState(
    addToCart.bind(null, productId),
    initialState,
  );

  useActionToast(state, isPending, {
    successTitle: "افزودن به سبد خرید انجام شد",
    errorTitle: "افزودن به سبد خرید انجام نشد",
  });

  if (!userId) {
    return (
      <Link href="/login" className={isBar ? "block" : undefined}>
        <Button
          className={
            isBar ? "w-full py-2.5 text-sm" : "mt-6 w-full py-6 text-lg"
          }
        >
          افزودن به سبد خرید
        </Button>
      </Link>
    );
  }

  return isAddToCart ? (
    <ChangeQuantity
      key={`${productId}-${defultQuantity}`}
      productId={productId}
      defultQuantity={defultQuantity}
      stock_quantity={stock_quantity}
      variant={variant}
    />
  ) : (
    <form action={formAction}>
      <Button
        type="submit"
        className={
          isBar ? "w-full py-2.5 text-sm" : "mt-2.5 w-full py-6 text-lg"
        }
        disabled={isPending}
      >
        {isPending ? "در حال افزودن..." : "افزودن به سبد خرید"}
      </Button>

      {!isBar && state.message && (
        <p
          className={`mt-3 text-center text-sm ${
            state.success ? "text-primary" : "text-destructive"
          }`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}

export default AddToCardButton;
