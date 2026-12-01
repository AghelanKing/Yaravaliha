"use client";

import { Star } from "lucide-react";
import {
  createContext,
  useActionState,
  useContext,
  useEffect,
  useState,
} from "react";
import Textarea from "../Textarea";
import { Button } from "@/components/ui/button";
import { editComment, type CommentState } from "@/app/actions/comment";
import { useActionToast } from "@/hooks/useActionToast";

type CommentType = {
  setRate: (rate: number) => void;
  rate: number;
};

const CommentContext = createContext<CommentType | null>(null);

function useCommentContext() {
  const context = useContext(CommentContext);
  if (!context) {
    throw new Error("useCommentContext must be used within CommentForm");
  }
  return context;
}

const initialState: CommentState = { errors: {}, message: "", success: false };

function EditComment({
  productName,
  productId,
  commentId,
  comment,
  defultRating,
  onCloseModal,
}: {
  productName?: string;
  userId?: string;
  productId?: string;
  commentId?: string;
  comment: string;
  defultRating: number;
  onCloseModal?: () => void;
}) {
  const [rate, setRate] = useState(0);

  const [state, formAction, isPending] = useActionState(
    editComment.bind(null, productId, commentId),
    initialState,
  );

  useActionToast(state, isPending, {
    successTitle: "ویرایش دیدگاه موفق بود",
    errorTitle: "ویرایش دیدگاه انجام نشد",
  });

  useEffect(() => {
    if (state.success) onCloseModal?.();
  }, [state.success, onCloseModal]);

  return (
    <CommentContext.Provider value={{ setRate, rate }}>
      <div className="my-5 p-2">
        <h1 className="text-center text-2xl font-bold">
          امتیاز و دیدگاه خود را ویرایش کنید.
        </h1>

        <h4 className="mt-2 text-center text-muted-foreground">
          {productName}
        </h4>

        <div className="mt-5 border-b pb-3">
          <h3 className="font-semibold text-primary">
            امتیاز خود را ویرایش کنید:
          </h3>
          <GivingRating defultRating={defultRating} />
        </div>

        <form className="mt-5" action={formAction}>
          <h3 className="font-semibold text-primary">
            دیدگاه خود را ویرایش کنید:
          </h3>

          <input name="rate" type="hidden" value={rate} />

          <Textarea
            className="mt-2 w-full"
            name="comment"
            maxLength={1000}
            defaultValue={comment || state.values?.comment}
          />

          {state.errors?.rate && (
            <p className="mt-1 text-sm text-destructive">{state.errors.rate}</p>
          )}

          {state.errors?.comment && (
            <p className="mt-1 text-sm text-destructive">
              {state.errors.comment}
            </p>
          )}

          {state.message && (
            <p
              className={`mt-1 text-sm ${
                state.success ? "text-primary" : "text-destructive"
              }`}
            >
              {state.message}
            </p>
          )}

          <Button
            type="submit"
            disabled={isPending}
            className="mt-5 w-full rounded-md py-5"
          >
            {isPending ? "در حال ثبت..." : "ثبت دیدگاه"}
          </Button>
        </form>
      </div>
    </CommentContext.Provider>
  );
}

function GivingRating({ defultRating }: { defultRating: number }) {
  const { rate, setRate } = useCommentContext();
  const [hover, setHover] = useState(defultRating || 0);
  const shown = hover || rate;

  return (
    <div
      className="mr-3 mt-2 flex items-center"
      onMouseLeave={() => setHover(0)}
    >
      <div className="flex gap-x-0.5">
        {Array.from({ length: 5 }, (_, i) => {
          const rating = i + 1;
          const filled = shown >= rating;

          return (
            <button
              key={rating}
              type="button"
              aria-label={`امتیاز ${rating} از ۵`}
              aria-pressed={rate === rating}
              onClick={() => setRate(rating)}
              onMouseEnter={() => setHover(rating)}
              className="rounded-sm p-0.5 transition-transform hover:scale-110"
            >
              <Star
                className={`size-7 ${
                  filled ? "fill-yellow-500 text-yellow-500" : "text-yellow-500"
                }`}
              />
            </button>
          );
        })}
      </div>

      <span className="mr-4 text-4xl font-bold text-primary">
        <span className="text-lg font-normal text-muted-foreground">
          امتیاز شما:
        </span>
        {rate || defultRating}
      </span>
    </div>
  );
}

export default EditComment;
