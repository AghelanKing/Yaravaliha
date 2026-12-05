import type { Metadata } from "next";
import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import NoData from "@/components/MYUI/NoData";
import OrderCard from "@/components/MYUI/profile/OrderCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getUserOrders } from "@/lib/data";
import { Suspense } from "react";
import { TbShoppingBag } from "react-icons/tb";

export const metadata: Metadata = {
  title: "سفارش‌های من",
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
  const orders = await getUserOrders();

  return (
    <>
      <h1 className="text-2xl font-bold">سفارش‌های من</h1>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="flex h-auto w-full max-w-full justify-start gap-1 overflow-x-auto lg:w-130">
          <TabsTrigger value="all" className="shrink-0 px-3 py-1.5">
            همه سفارش‌ها
          </TabsTrigger>
          <TabsTrigger value="current" className="shrink-0 px-3 py-1.5">
            جاری
          </TabsTrigger>
          <TabsTrigger value="delivered" className="shrink-0 px-3 py-1.5">
            تحویل داده شده
          </TabsTrigger>
          <TabsTrigger value="refunded" className="shrink-0 px-3 py-1.5">
            مرجوع شده
          </TabsTrigger>
          <TabsTrigger value="cancelled" className="shrink-0 px-3 py-1.5">
            لغو شده
          </TabsTrigger>
          <TabsTrigger value="failed" className="shrink-0 px-3 py-1.5">
            ناموفق
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <OrdersContent
            orders={orders.all}
            title="هنوز سفارشی ثبت نکرده‌اید"
            message="بعد از ثبت اولین سفارش، می‌توانید وضعیت و جزئیات آن را از این قسمت دنبال کنید."
          />
        </TabsContent>

        <TabsContent value="current">
          <OrdersContent
            orders={orders.current}
            title="سفارش جاری ندارید"
            message="در حال حاضر سفارش در انتظار پرداخت، در حال بسته‌بندی یا ارسال ندارید."
          />
        </TabsContent>

        <TabsContent value="delivered">
          <OrdersContent
            orders={orders.delivered}
            title="هنوز سفارشی تحویل نگرفته‌اید"
            message="سفارش‌هایی که با موفقیت به دستتان برسند، در این قسمت نمایش داده می‌شوند."
          />
        </TabsContent>

        <TabsContent value="refunded">
          <OrdersContent
            orders={orders.refunded}
            title="سفارش مرجوع‌شده‌ای ندارید"
            message="در حال حاضر هیچ سفارش مرجوع‌شده‌ای برای شما ثبت نشده است."
          />
        </TabsContent>

        <TabsContent value="cancelled">
          <OrdersContent
            orders={orders.cancelled}
            title="سفارش لغوشده‌ای ندارید"
            message="سفارش‌هایی که لغو شوند، در این قسمت نمایش داده می‌شوند."
          />
        </TabsContent>

        <TabsContent value="failed">
          <OrdersContent
            orders={orders.failed}
            title="سفارش ناموفقی ندارید"
            message="سفارش‌هایی که پرداخت آن‌ها ناموفق بوده، در این قسمت نمایش داده می‌شوند."
          />
        </TabsContent>
      </Tabs>
    </>
  );
}

type OrdersContentProps = {
  orders: Awaited<ReturnType<typeof getUserOrders>>["all"];
  title: string;
  message: string;
};

function OrdersContent({ orders, title, message }: OrdersContentProps) {
  if (orders.length === 0) {
    return (
      <NoData
        Icon={TbShoppingBag}
        title={title}
        message={message}
        className="h-60"
      />
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
}
