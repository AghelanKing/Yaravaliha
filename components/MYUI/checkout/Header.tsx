"use client";

import { Button } from "@/components/ui/button";
import { FiArrowRight } from "react-icons/fi";
import Logo from "../Logo";
import { useRouter } from "next/navigation";

function Header() {
  const router = useRouter();
  return (
    <div className="mb-8 flex items-center gap-3 border-b border-border pb-4">
      <div className="flex min-w-0 items-center gap-x-4">
        <Button
          className={"shrink-0 py-5!"}
          onClick={() => router.back()}
          variant={"outline"}
        >
          <FiArrowRight className="size-5" />
        </Button>
        <h1 className="truncate text-2xl font-bold text-accent-foreground sm:text-3xl">
          تکمیل سفارش
        </h1>
      </div>

      <div className="ml-auto hidden shrink-0 sm:block">
        <Logo width={92} height={92} />
      </div>
    </div>
  );
}

export default Header;
