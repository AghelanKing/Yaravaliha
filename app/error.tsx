"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-4 text-center"
      dir="rtl"
    >
      <span className="text-7xl font-bold text-destructive">!</span>

      <h1 className="mt-6 text-2xl font-bold">مشکلی پیش آمده است!</h1>

      <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
        متأسفیم، هنگام نمایش این صفحه مشکلی پیش آمده است. لطفاً دوباره تلاش
        کنید.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={() => reset()}>تلاش مجدد</Button>

        <Button variant="outline" onClick={() => router.push("/")}>
          بازگشت به صفحه اصلی
        </Button>
      </div>
    </main>
  );
}
