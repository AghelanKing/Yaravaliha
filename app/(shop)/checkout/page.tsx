import CheckoutForm from "@/components/MYUI/checkout/CheckoutForm";
import Header from "@/components/MYUI/checkout/Header";
import OrderSummary from "@/components/MYUI/checkout/OrderSummary";
import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import { getCartItems, getCurrentUserProfile } from "@/lib/data";
import { Suspense } from "react";

export default async function CheckoutPage() {
  return (
    <main className="container mx-auto py-10 px-7! mt-30">
      <Header />

      <Suspense
        fallback={
          <div className="flex min-h-48 items-center justify-center">
            <LoadingSpinner size="lg" label="لطفاً صبر کنید..." />
          </div>
        }
      >
        <ChecoutWithData />
      </Suspense>
    </main>
  );
}

async function ChecoutWithData() {
  const [{ user, profile }, cartItems] = await Promise.all([
    getCurrentUserProfile(),
    getCartItems(),
  ]);

  if (!user) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
      <CheckoutForm profile={profile} />

      <OrderSummary cartItems={cartItems} />
    </div>
  );
}
