import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import OrderDetails from "@/components/MYUI/profile/OrderDetails";
import { getCurrentUserProfile, getUserOrder } from "@/lib/data";
import { redirect, notFound } from "next/navigation";
import { Suspense } from "react";

type Props = {
  params: Promise<{
    orderId?: string;
  }>;
};

export default async function Page({ params }: Props) {
  return (
    <main className="min-w-0 flex-1 space-y-6">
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
    </main>
  );
}

async function PageWithData({ params }: Props) {
  const { orderId } = await params;

  if (!orderId) {
    notFound();
  }

  const { user, profile } = await getCurrentUserProfile();

  if (!user || !profile) {
    redirect("/login");
  }

  if (profile.is_admin) {
    redirect(`/profile/admin/order/${orderId}`);
  }

  const order = await getUserOrder(orderId);

  if (!order || order.length === 0) {
    notFound();
  }

  return (
    <div>
      <OrderDetails order={order[0]} />
    </div>
  );
}
