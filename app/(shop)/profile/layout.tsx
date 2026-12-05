import type { Metadata } from "next";
import { ReactNode } from "react";
import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import SideNav from "@/components/MYUI/profile/SideNav";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Suspense } from "react";
import { FaRegCircleUser } from "react-icons/fa6";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="mt-30">
      <div className="flex items-center justify-center gap-3 px-4">
        <FaRegCircleUser className="size-12 shrink-0 rotate-15 rounded-xl bg-sidebar-accent p-2 text-5xl text-primary shadow-sm shadow-primary" />

        <div className="min-w-0">
          <TextGenerateEffect
            classNameWord="text-xl md:text-4xl!"
            words={"حساب کاربری"}
          />

          <div className="mb-5 mt-2 flex justify-center gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-primary" />
            <span className="h-1.5 w-4 rounded-full bg-[#facc15]" />
            <span className="h-1.5 w-2 rounded-full bg-[#d946ef]" />
          </div>
        </div>
      </div>

      <div className="relative mt-6 flex w-full flex-col gap-5 p-4 sm:p-7 lg:flex-row">
        <Suspense fallback={<LoadingSpinner />}>
          <SideNav />
        </Suspense>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
