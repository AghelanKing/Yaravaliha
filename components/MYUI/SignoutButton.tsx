"use client";

import { LogOut } from "lucide-react";
import { Button } from "../ui/button";
import { signOut } from "@/app/actions/auth";
import { toast } from "@/components/ui/toast";
import { useTransition } from "react";
import { cn } from "cn";

function SignoutButton({ className }: { className?: string }) {
  const [isPending, startTransition] = useTransition();

  function handleSignOut() {
    startTransition(async () => {
      try {
        const result = await signOut();

        if (result?.error) {
          toast.add({
            type: "error",
            title: "خروج از حساب انجام نشد",
            description: result.error,
            priority: "high",
          });
        }
      } catch {
        toast.add({
          type: "error",
          title: "خروج از حساب انجام نشد",
          description: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.",
          priority: "high",
        });
      }
    });
  }

  return (
    <Button
      onClick={handleSignOut}
      disabled={isPending}
      variant={"destructive"}
      className={cn("py-5 flex gap-x-1 w-full justify-start", className)}
    >
      <LogOut className="text-lg" />
      {isPending ? "در حال خروج..." : "خروج از حساب کاربری"}
    </Button>
  );
}

export default SignoutButton;
