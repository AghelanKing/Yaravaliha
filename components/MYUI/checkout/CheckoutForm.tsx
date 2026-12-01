"use client";

import Input from "@/components/MYUI/Input";
import ProvinceCitySelect from "./ProvinceCitySelect";
import type { Profile } from "@/lib/difintions";
import Textarea from "../Textarea";
import { useActionState, useEffect } from "react";
import { OrderState, setOrder } from "@/app/actions/order";
import { useRouter } from "next/navigation";
import { useActionToast } from "@/hooks/useActionToast";

function CheckoutForm({ profile }: { profile: Profile | null }) {
  const initialState: OrderState = {
    success: false,
  };

  const [state, formAction, isPending] = useActionState(setOrder, initialState);

  useActionToast(state, isPending, {
    successTitle: "ثبت سفارش موفق بود",
    errorTitle: "ثبت سفارش انجام نشد",
  });

  const phoneNumber = profile?.phone_number
    ? `0${profile.phone_number.slice(2)}`
    : "";

  const router = useRouter();

  useEffect(() => {
    if (state.success && state.orderId) {
      router.push(`/checkout/payment?orderId=${state.orderId}`);
    }
  }, [state.success, state.orderId, router]);

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">اطلاعات گیرنده</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="first_name" className="font-medium">
              نام
            </label>
            <Input
              id="first_name"
              name="first_name"
              placeholder="نام گیرنده"
              defaultValue={profile?.first_name ?? ""}
            />
            {state.errors?.first_name?.[0] && (
              <p className="text-sm text-destructive">
                {state.errors.first_name[0]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="last_name" className="font-medium">
              نام خانوادگی
            </label>
            <Input
              id="last_name"
              name="last_name"
              placeholder="نام خانوادگی گیرنده"
              defaultValue={profile?.last_name ?? ""}
            />
            {state.errors?.last_name?.[0] && (
              <p className="text-sm text-destructive">
                {state.errors.last_name[0]}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">آدرس تحویل سفارش</h2>

        <ProvinceCitySelect />

        {state.errors?.province_id?.[0] && (
          <p className="text-sm text-destructive">
            {state.errors.province_id[0]}
          </p>
        )}

        {state.errors?.city_id?.[0] && (
          <p className="text-sm text-destructive">{state.errors.city_id[0]}</p>
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor="address" className="font-medium">
            آدرس دقیق
          </label>
          <Textarea
            id="address"
            name="address"
            placeholder="خیابان، کوچه، پلاک، واحد و..."
            rows={4}
          />
          {state.errors?.address?.[0] && (
            <p className="text-sm text-destructive">
              {state.errors.address[0]}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="font-medium">
              شماره موبایل
            </label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="09123456789"
              defaultValue={phoneNumber}
            />
            {state.errors?.phone?.[0] && (
              <p className="text-sm text-destructive">
                {state.errors.phone[0]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="postal_code" className="font-medium">
              کد پستی
            </label>
            <Input
              id="postal_code"
              name="postal_code"
              placeholder="۱۰ رقم"
              maxLength={10}
              inputMode="numeric"
            />
            {state.errors?.postal_code?.[0] && (
              <p className="text-sm text-destructive">
                {state.errors.postal_code[0]}
              </p>
            )}
          </div>
        </div>
      </div>

      {state.message && (
        <p
          className={`rounded-lg p-3 text-sm ${
            state.success
              ? "bg-green-500/10 text-green-700"
              : "bg-destructive/10 text-destructive"
          }`}
          role="status"
        >
          {state.message}
        </p>
      )}

      <div className="border-t border-border pt-5 flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">
          با ثبت سفارش، اطلاعات گیرنده و آدرس برای ارسال سفارش ذخیره می‌شود.
        </p>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "در حال ثبت سفارش..." : "ثبت اطلاعات و ادامه"}
        </button>
      </div>
    </form>
  );
}

export default CheckoutForm;
