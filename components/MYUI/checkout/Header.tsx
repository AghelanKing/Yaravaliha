"use client";

import { Button } from "@/components/ui/button";
import { FiArrowRight } from "react-icons/fi";
import Logo from "../Logo";
import { useRouter } from "next/navigation";

function Header() {
  const router = useRouter();
  return (
    <div className="flex mb-8 items-center border-b border-border pb-4">
      <div className="flex gap-x-4 items-center">
        <Button
          className={"py-5!"}
          onClick={() => router.back()}
          variant={"outline"}
        >
          <FiArrowRight className="size-5" />
        </Button>
        <h1 className="text-3xl font-bold text-accent-foreground">
          تکمیل سفارش
        </h1>
      </div>

      <div className="mr-110">
        <Logo width={92} height={92} />
      </div>
    </div>
  );
}

export default Header;
