import type { Metadata } from "next";
import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import { Suspense } from "react";
import { getOrder } from "@/lib/data";
import { formatToman, getCurrentTime } from "@/lib/utils";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "پرداخت سفارش",
  robots: {
    index: false,
    follow: false,
  },
};

type Props = {
  searchParams: Promise<{
    orderId?: string;
  }>;
};

export default function PaymentPage({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto mt-30 px-7 py-10 flex justify-center">
          <LoadingSpinner size="lg" label="لطفاً صبر کنید..." />
        </div>
      }
    >
      <PaymentContent searchParams={searchParams} />
    </Suspense>
  );
}

async function PaymentContent({ searchParams }: Props) {
  const { orderId } = await searchParams;

  if (!orderId) redirect("/checkout");

  const { user, order } = await getOrder(orderId);

  if (!user) redirect("/login");
  if (!order) redirect("/checkout");

  if (order.payment_status !== "pending") redirect("/");

  const isExpired = Date.parse(order.expires_at) <= getCurrentTime();

  if (isExpired) {
    return (
      <p className="container mx-auto mt-30 px-7 py-10">
        مهلت پرداخت این سفارش به پایان رسیده است.
      </p>
    );
  }

  return (
    <div className="container mx-auto mt-30 px-7 py-10">
      <div className="mx-auto max-w-lg rounded-2xl border p-6 flex flex-col gap-6">
        <h1 className="text-xl font-bold">پرداخت سفارش</h1>

        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">مبلغ قابل پرداخت</span>
          <span className="font-bold">{formatToman(order.total)}</span>
        </div>

        <p className="text-sm text-muted-foreground">
          برای تکمیل سفارش، وارد مرحله پرداخت شوید.
        </p>
      </div>
    </div>
  );
}
