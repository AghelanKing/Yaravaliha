import type { Metadata } from "next";
import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import OrderCard from "@/components/MYUI/profile/OrderCard";
import { getCurrentUserProfile, getOrdersStats } from "@/lib/data";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import {
  TbShoppingBag,
  TbShoppingBagCheck,
  TbShoppingBagX,
} from "react-icons/tb";

export const metadata: Metadata = {
  title: "پیشخوان",
};

export default async function Page() {
  return (
    <div className="min-w-0 flex-1 space-y-6">
      <Suspense
        fallback={
          <LoadingSpinner
            size="lg"
            label="درحال بارگذاری..."
            className="flex w-full h-50 justify-center items-center"
          />
        }
      >
        <PageWithData />
      </Suspense>
    </div>
  );
}

async function PageWithData() {
  const { user, profile } = await getCurrentUserProfile();

  if (!user || !profile) {
    redirect("/login");
  }

  if (profile.is_admin) {
    redirect("/profile/admin");
  }

  const stats = await getOrdersStats();

  return (
    <>
      <h1 className="text-2xl font-bold">خلاصه فعالیت‌های من</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex gap-x-2 items-center">
            <TbShoppingBag className="size-12 p-2 rounded-full bg-blue-200 text-blue-600" />
            <p className="text-sm text-muted-foreground">کل سفارش‌ها</p>
          </div>
          <p className="mt-3 text-3xl font-bold text-blue-800 mr-4">
            {stats.total}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex gap-x-2 items-center">
            <TbShoppingBagCheck className="size-12 p-2 rounded-full bg-green-200 text-green-600" />
            <p className="text-sm text-muted-foreground">سفارش های تحویل شده</p>
          </div>
          <p className="mt-3 text-3xl font-bold text-green-800 mr-4">
            {stats.successful}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex gap-x-2 items-center">
            <TbShoppingBagX className="size-12 p-2 rounded-full bg-red-200 text-red-600" />
            <p className="text-sm text-muted-foreground">
              سفارش های لغو شده و ناموفق
            </p>
          </div>
          <p className="mt-3 text-3xl font-bold text-red-800 mr-4">
            {stats.unsuccessful}
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-5">آخرین سفارش</h2>
        {stats.current && <OrderCard order={stats.current} />}
      </div>
    </>
  );
}
