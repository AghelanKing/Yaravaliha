import type { Metadata } from "next";
import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import OrderDetails from "@/components/MYUI/profile/OrderDetails";
import { getAdminOrder } from "@/lib/data";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "مدیریت سفارش",
};

type Props = {
  params: Promise<{
    orderId?: string;
  }>;
};

export default async function Page({ params }: Props) {
  return (
    <div className="min-w-0 flex-1 space-y-6">
      <h1 className="sr-only">مدیریت سفارش</h1>

      <Suspense
        fallback={
          <LoadingSpinner
            size="lg"
            label="درحال بارگذاری..."
            className="flex w-full h-50 justify-center items-center"
          />
        }
      >
        <PageWithData params={params} />
      </Suspense>
    </div>
  );
}

async function PageWithData({ params }: Props) {
  const { orderId } = await params;

  if (!orderId) {
    notFound();
  }

  const { user, isAdmin, order } = await getAdminOrder(orderId);

  if (!user) {
    redirect("/login");
  }

  if (!isAdmin) {
    redirect("/profile/order");
  }

  if (!order) {
    notFound();
  }

  return (
    <div>
      <OrderDetails order={order} isAdmin />
    </div>
  );
}
