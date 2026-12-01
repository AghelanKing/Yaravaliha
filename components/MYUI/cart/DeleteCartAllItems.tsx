"use client";

import { deleteAllItemCart } from "@/app/actions/cart";
import { Button } from "@/components/ui/button";
import { useActionToast } from "@/hooks/useActionToast";
import { useActionState, useEffect } from "react";

function DeleteAllCartItem({ onCloseModal }: { onCloseModal?: () => void }) {
  const [state, formAction, isPending] = useActionState(deleteAllItemCart, {
    message: "",
    success: false,
  });

  useActionToast(state, isPending, {
    successTitle: "سبد خرید خالی شد",
    errorTitle: "حذف محصولات انجام نشد",
  });

  useEffect(() => {
    if (state.success) onCloseModal?.();
  }, [state.success, onCloseModal]);

  return (
    <form className="mt-8" action={formAction}>
      <h2 className="text-2xl font-semibold">حذف همه محصولات از سبد خرید</h2>

      <p className="mt-2 text-sm text-gray-400">
        آیا مطمئن هستید که می‌خواهید همه محصولات را حذف کنید؟
      </p>

      <div className="mt-3 flex w-full items-center justify-end gap-x-1">
        <Button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onCloseModal?.();
          }}
          className="px-4 py-5"
          variant="outline"
        >
          انصراف
        </Button>

        <Button
          type="submit"
          variant="destructive"
          className="px-5 py-5"
          disabled={isPending}
        >
          {isPending ? "درحال حذف..." : "حذف"}
        </Button>
      </div>
    </form>
  );
}

export default DeleteAllCartItem;
