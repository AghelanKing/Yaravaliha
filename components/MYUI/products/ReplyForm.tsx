"use client";

import { useActionState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { setReply } from "@/app/actions/comment";
import { useActionToast } from "@/hooks/useActionToast";

type Props = {
  productId: string;
  parentReviewId: string;
  replyToUserId: string;
  replyToName: string;
  onCloseModal?: () => void;
};

function ReplyForm({
  productId,
  parentReviewId,
  replyToUserId,
  replyToName,
  onCloseModal,
}: Props) {
  const setReplyWithIds = setReply.bind(
    null,
    productId,
    parentReviewId,
    replyToUserId,
  );

  const [state, formAction, isPending] = useActionState(setReplyWithIds, {
    success: false,
    message: "",
  });

  useActionToast(state, isPending, {
    successTitle: "ثبت پاسخ موفق بود",
    errorTitle: "ثبت پاسخ انجام نشد",
  });

  useEffect(() => {
    if (state.success) onCloseModal?.();
  }, [state.success, onCloseModal]);

  return (
    <form action={formAction} className="mt-8">
      <h2 className="text-2xl font-semibold text-center mb-5">ثبت پاسخ</h2>

      <div className="mb-5 rounded-xl border border-primary/15 bg-primary/5 p-3">
        <span className="text-sm font-semibold text-primary">
          پاسخ به {replyToName}
        </span>

        <p className="mt-1 text-xs text-muted-foreground">
          پاسخ شما در بخش دیدگاه‌های این محصول نمایش داده می‌شود.
        </p>
      </div>

      <textarea
        name="comment"
        required
        minLength={2}
        maxLength={1000}
        placeholder="پاسخ خود را بنویسید..."
        className="min-h-32 w-full resize-y rounded-xl border border-border bg-background p-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
      />

      {state.message && (
        <p
          className={`mt-2 text-sm ${
            state.success ? "text-primary" : "text-destructive"
          }`}
        >
          {state.message}
        </p>
      )}

      <div className="mt-5 flex justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCloseModal}
          disabled={isPending}
        >
          انصراف
        </Button>

        <Button type="submit" disabled={isPending}>
          {isPending ? "در حال ثبت..." : "ثبت پاسخ"}
        </Button>
      </div>
    </form>
  );
}

export default ReplyForm;
