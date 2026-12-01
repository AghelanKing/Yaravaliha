"use client";
import { BlurFade } from "@/components/ui/blur-fade";
import { Send, Star } from "lucide-react";
import Textarea from "../Textarea";
import Input from "../Input";
import { useActionState } from "react";
import { setFeedback } from "@/app/actions/feedback";
import { Button } from "@/components/ui/button";
import { useActionToast } from "@/hooks/useActionToast";

function FeedbackForm() {
  const [state, formAction, isPending] = useActionState(setFeedback, {
    success: false,
  });

  useActionToast(state, isPending, {
    successTitle: "ثبت نظر موفق بود",
    errorTitle: "ثبت نظر انجام نشد",
  });

  return (
    <BlurFade className="relative mt-2 overflow-hidden rounded-[2.5rem] bg-[#F0F7EE] px-6 py-12 sm:px-12 sm:py-16">
      <div className="absolute -right-20 -top-20 size-64 rounded-full bg-green-300/30 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 size-64 rounded-full bg-yellow-300/30 blur-3xl" />

      <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
        {/* Text */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-green-700 shadow-sm">
            <Star size={16} />
            صدای شما برای ما مهمه
          </span>

          <h2 className="mt-6 text-3xl font-black leading-relaxed text-gray-900 sm:text-4xl">
            نظرت درباره
            <span className="text-green-700"> یاراولی‌ها </span>
            چیه؟
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-9 text-gray-600 sm:text-base">
            تجربه‌ات از محصولات و مجموعه یاراولی‌ها رو با ما به اشتراک بذار.
            نظرات شما به ما کمک می‌کنه تا هر روز بهتر از قبل باشیم.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 text-sm font-medium text-gray-600">
            <span className="rounded-xl bg-white px-4 py-3">
              💚 نظرات شما ارزشمنده
            </span>
            <span className="rounded-xl bg-white px-4 py-3">
              🌱 همراه رشد ما باشید
            </span>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="text-xl font-black text-gray-900">ثبت نظر شما</h3>

          <p className="mt-2 text-sm leading-7 text-gray-500">
            خوشحال می‌شیم نظرتون رو درباره کارمون بدونیم.
          </p>

          <form className="mt-7 space-y-5" action={formAction}>
            <div>
              <label
                htmlFor="feedback-name"
                className="mb-2 block text-sm font-bold text-gray-700"
              >
                نام شما
              </label>

              <Input
                id="feedback-name"
                name="name"
                type="text"
                placeholder="نام خود را وارد کنید"
                required
              />
              {state.errors?.name?.[0] && (
                <p className="text-sm text-destructive">
                  {state.errors.name[0]}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="feedback-message"
                className="mb-2 block text-sm font-bold text-gray-700"
              >
                نظر شما درباره یاراولی‌ها
              </label>

              <Textarea
                id="feedback-message"
                name="message"
                placeholder="تجربه و نظرتون رو اینجا بنویسید..."
                required
              />
              {state.errors?.message?.[0] && (
                <p className="text-sm text-destructive">
                  {state.errors.message[0]}
                </p>
              )}
            </div>

            <Button
              disabled={isPending}
              type="submit"
              className="w-full py-6 text-lg"
            >
              <Send size={18} />
              {isPending ? "درحال ارسال..." : "ارسال نظر"}
            </Button>

            <p className="text-center text-xs leading-6 text-gray-400">
              نظرات پس از بررسی، در صفحه اصلی سایت نمایش داده می‌شوند.
            </p>
          </form>
        </div>
      </div>
    </BlurFade>
  );
}

export default FeedbackForm;
