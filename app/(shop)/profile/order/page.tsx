import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import NoData from "@/components/MYUI/NoData";
import OrderCard from "@/components/MYUI/profile/OrderCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getUserOrders } from "@/lib/data";
import { Suspense } from "react";
import { TbShoppingBag } from "react-icons/tb";

export default function Page() {
  return (
    <main className="min-w-0 flex-1 space-y-6">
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
    </main>
  );
}

async function OrdersList() {
  const orders = await getUserOrders();

  return (
    <>
      <h1 className="text-2xl font-bold">سفارش‌های من</h1>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="flex h-auto w-130 flex-wrap justify-start gap-1">
          <TabsTrigger value="all">همه سفارش‌ها</TabsTrigger>
          <TabsTrigger value="current">جاری</TabsTrigger>
          <TabsTrigger value="delivered">تحویل داده شده</TabsTrigger>
          <TabsTrigger value="refunded">مرجوع شده</TabsTrigger>
          <TabsTrigger value="cancelled">لغو شده</TabsTrigger>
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
            message="در حال حاضر هیچ سفارش در حال پردازش یا ارسالی ندارید."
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
