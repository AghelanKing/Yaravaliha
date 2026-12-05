import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-4 text-center"
      dir="rtl"
    >
      <span className="text-8xl font-bold text-primary">404</span>

      <h1 className="mt-6 text-2xl font-bold">صفحه مورد نظر پیدا نشد!</h1>

      <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
        متأسفیم، صفحه‌ای که دنبالش هستید وجود ندارد یا ممکن است آدرس آن تغییر
        کرده باشد.
      </p>

      <Link href="/">
        <Button className="mt-8">بازگشت به صفحه اصلی</Button>
      </Link>
    </main>
  );
}
