"use client";

import { updateQuantityItemCart } from "@/app/actions/cart";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useDebounce } from "@/hooks/useDebounce";
import { Minus, Plus, Trash } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Modal, { ModalOpen, ModalWindow } from "../Modal";
import DeleteCartItem from "./DeleteCartItems";

function ChangeQuantityCartItem({
  productId,
  defultQuantity,
  stock_quantity,
}: {
  productId?: string;
  defultQuantity: number;
  stock_quantity: number;
}) {
  const [quantity, setQuantity] = useState(defultQuantity);
  const [isPending, setIsPending] = useState(false);
  const [message, setMessage] = useState("");

  const debouncedQuantity = useDebounce(quantity, 700);
  const lastSaved = useRef(defultQuantity);

  // ذخیره بعد از debounce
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

  const shouldShowDelete = quantity <= 1 || stock_quantity <= 0;

  return (
    <div className="w-full flex flex-col gap-2 sm:w-[85%]">
      <div className="flex border rounded-xl p-0.5">
        <Button
          type="button"
          disabled={isPending || quantity >= stock_quantity}
          className="py-5 rounded-xl disabled:cursor-not-allowed"
          onClick={handleIncrease}
        >
          <Plus className="size-5" />
        </Button>

        <span className="flex-1 flex justify-center items-center text-3xl font-bold text-primary">
          <span className="text-sm text-gray-400! ml-1">
            {quantity >= stock_quantity && "حداکثر"}
          </span>
          {quantity}
        </span>

        {shouldShowDelete ? (
          <Modal>
            <ModalOpen opens="deleteCartItem">
              <Button
                type="button"
                disabled={isPending}
                className="py-5 rounded-xl disabled:cursor-not-allowed"
              >
                {isPending ? (
                  <span className="size-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  <Trash className="size-5" />
                )}
              </Button>
            </ModalOpen>

            <ModalWindow
              width="w-[92%] max-w-sm md:w-[35%]"
              name="deleteCartItem"
            >
              <DeleteCartItem productId={productId} />
            </ModalWindow>
          </Modal>
        ) : (
          <Button
            type="button"
            disabled={isPending}
            className="py-5 rounded-xl disabled:cursor-not-allowed"
            onClick={handleDecrease}
          >
            <Minus className="size-5" />
          </Button>
        )}
      </div>

      {quantity > stock_quantity && stock_quantity > 0 && (
        <p className="text-sm text-destructive">
          موجودی فعلی محصول {stock_quantity} عدد است. برای ادامه، تعداد را کاهش
          دهید.
        </p>
      )}

      {stock_quantity === 0 && (
        <p className="text-sm text-destructive">
          این محصول در حال حاضر ناموجود است.
        </p>
      )}

      {message && <p className="text-sm text-destructive">{message}</p>}
    </div>
  );
}

export default ChangeQuantityCartItem;
