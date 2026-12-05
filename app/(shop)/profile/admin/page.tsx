import type { Metadata } from "next";
import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import NoData from "@/components/MYUI/NoData";
import OrderCard from "@/components/MYUI/profile/OrderCard";
import { getCurrentUserProfile, getOrders } from "@/lib/data";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { TbShoppingBagX } from "react-icons/tb";

export const metadata: Metadata = {
  title: "مدیریت سفارش‌ها",
};

export default function Page() {
  return (
    <div className="min-w-0 flex-1 space-y-6">
      <Suspense
        fallback={
          <LoadingSpinner
            size="lg"
            label="در حال بارگذاری سفارش‌ها..."
            className="flex h-50 w-full items-center justify-center"
          />
        }
      >
        <OrdersList />
      </Suspense>
    </div>
  );
}

async function OrdersList() {
  const { user, profile } = await getCurrentUserProfile();

  if (!user || !profile) {
    redirect("/login");
  }

  if (!profile.is_admin) {
    redirect("/profile");
  }

  const orders = await getOrders();

  if (orders.length === 0) {
    return (
      <NoData
        Icon={TbShoppingBagX}
        title="هنوز سفارشی وجود نداره"
        message="هنوز کسی سفارش نداده است. لطفا تا زمان سفارش صبر نمایید."
      />
    );
  }

  return (
    <>
      <h1 className="text-2xl font-bold">تمام سفارش ها</h1>
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          href={`/profile/admin/order/${order.id}`}
        />
      ))}
    </>
  );
}
