"use client";

import { deleteItemCart, updateQuantityItemCart } from "@/app/actions/cart";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useDebounce } from "@/hooks/useDebounce";
import { Minus, Plus, Trash } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

function ChangeQuantity({
  productId,
  defultQuantity,
  stock_quantity,
  variant = "card",
}: {
  productId?: string;
  defultQuantity: number;
  stock_quantity: number;
  variant?: "card" | "bar";
}) {
  const isBar = variant === "bar";
  const [quantity, setQuantity] = useState(defultQuantity);
  const [isPending, setIsPending] = useState(false);
  const [message, setMessage] = useState("");

  const debouncedQuantity = useDebounce(quantity, 700);
  const lastSaved = useRef(defultQuantity);

  useEffect(() => {
    if (!productId || debouncedQuantity === lastSaved.current) return;

    let cancelled = false;

    (async () => {
      setIsPending(true);

      try {
        const result = await updateQuantityItemCart(
          productId,
          debouncedQuantity,
        );
        if (cancelled) return;

        if (result.success) {
          lastSaved.current = debouncedQuantity;
          setMessage("");
        } else {
          setMessage(result.message);
          setQuantity(result.quantity ?? lastSaved.current);
          toast.add({
            type: "error",
            title: "تغییر تعداد انجام نشد",
            description: result.message,
            priority: "high",
          });
        }
      } catch {
        if (cancelled) return;
        const errorMessage = "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.";
        setMessage(errorMessage);
        setQuantity(lastSaved.current);
        toast.add({
          type: "error",
          title: "تغییر تعداد انجام نشد",
          description: errorMessage,
          priority: "high",
        });
      } finally {
        if (!cancelled) setIsPending(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [debouncedQuantity, productId]);

  function handleIncrease() {
    if (isPending || quantity >= stock_quantity) return;
    setMessage("");
    setQuantity((prev) => Math.min(prev + 1, stock_quantity));
  }

  function handleDecrease() {
    if (isPending || quantity <= 1) return;
    setMessage("");
    setQuantity((prev) => Math.max(prev - 1, 1));
  }

  async function handleDelete() {
    if (isPending || !productId) return;

    setIsPending(true);
    setMessage("");

    try {
      const result = await deleteItemCart(productId);

      if (result?.success) {
        toast.add({
          type: "success",
          title: "حذف محصول انجام شد",
          description: result.message,
        });
      } else {
        const errorMessage = result?.message ?? "حذف محصول انجام نشد.";
        setMessage(errorMessage);
        toast.add({
          type: "error",
          title: "حذف محصول انجام نشد",
          description: errorMessage,
          priority: "high",
        });
      }
    } catch {
      const errorMessage = "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.";
      setMessage(errorMessage);
      toast.add({
        type: "error",
        title: "حذف محصول انجام نشد",
        description: errorMessage,
        priority: "high",
      });
    } finally {
      setIsPending(false);
    }
  }

  const shouldShowDelete = quantity <= 1 || stock_quantity <= 0;

  return (
    <div
      className={
        isBar
          ? "flex w-full items-center gap-2"
          : "w-full flex flex-wrap items-center mt-7 gap-4"
      }
    >
      <div
        className={
          isBar
            ? "flex w-full border rounded-lg p-0.5"
            : "w-[60%] flex border rounded-xl p-0.5"
        }
      >
        <Button
          type="button"
          disabled={isPending || quantity >= stock_quantity}
          className={
            isBar
              ? "py-2.5 px-2 rounded-lg disabled:cursor-not-allowed"
              : "py-6 px-4 rounded-xl disabled:cursor-not-allowed"
          }
          onClick={handleIncrease}
        >
          <Plus className="size-5" />
        </Button>

        <span
          className={
            isBar
              ? "flex-1 flex justify-center items-center text-xl font-bold text-primary"
              : "flex-1 flex justify-center items-center text-3xl font-bold text-primary"
          }
        >
          <span className="text-sm text-gray-400! ml-1">
            {quantity >= stock_quantity && "حداکثر"}
          </span>
          {quantity}
        </span>

        {shouldShowDelete ? (
          <Button
            type="button"
            disabled={isPending}
            onClick={handleDelete}
            className={
              isBar
                ? "py-2.5 px-2 rounded-lg disabled:cursor-not-allowed"
                : "py-6 px-4 rounded-xl disabled:cursor-not-allowed"
            }
          >
            {isPending ? (
              <span className="size-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              <Trash className="size-5" />
            )}
          </Button>
        ) : (
          <Button
            type="button"
            disabled={isPending}
            className={
              isBar
                ? "py-2.5 px-2 rounded-lg disabled:cursor-not-allowed"
                : "py-6 px-4 rounded-xl disabled:cursor-not-allowed"
            }
            onClick={handleDecrease}
          >
            <Minus className="size-5" />
          </Button>
        )}
      </div>

      {!isBar && (
        <div className="w-[40%] flex items-center">
          <Link href="/cart" className="text-xs text-gray-500">
            مشاهده <span className="mr-px text-primary text-sm">سبد خرید</span>
          </Link>
        </div>
      )}

      {!isBar && quantity > stock_quantity && stock_quantity > 0 && (
        <p className="w-full text-sm text-destructive">
          موجودی فعلی محصول {stock_quantity} عدد است. برای ادامه، تعداد را کاهش
          دهید.
        </p>
      )}

      {!isBar && stock_quantity === 0 && (
        <p className="w-full text-sm text-destructive">
          این محصول در حال حاضر ناموجود است.
        </p>
      )}

      {!isBar && message && (
        <p className="w-full text-sm text-destructive">{message}</p>
      )}
    </div>
  );
}

export default ChangeQuantity;
