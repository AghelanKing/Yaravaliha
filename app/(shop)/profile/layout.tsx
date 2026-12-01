import { ReactNode } from "react";
import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import SideNav from "@/components/MYUI/profile/SideNav";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Suspense } from "react";
import { FaRegCircleUser } from "react-icons/fa6";

export default async function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="mt-30">
      <div className="flex relative justify-center">
        <FaRegCircleUser className="bg-sidebar-accent mt-3.5 size-12 text-primary text-5xl p-2 rounded-xl absolute right-[42.3%] rotate-15 shadow-sm shadow-primary" />
        <div className="mr-10">
          <TextGenerateEffect
            classNameWord="text-xl md:text-4xl!"
            words={"حساب کاربری"}
          />

          <div className="mb-5 flex gap-1.5 justify-center mt-2">
            <span className="h-1.5 w-12 rounded-full bg-primary" />
            <span className="h-1.5 w-4 rounded-full bg-[#facc15]" />
            <span className="h-1.5 w-2 rounded-full bg-[#d946ef]" />
          </div>
        </div>
      </div>

      <div className="relative mt-6 flex w-full gap-5 p-7">
        <Suspense fallback={<LoadingSpinner />}>
          <SideNav />
        </Suspense>

        {children}
      </div>
    </div>
  );
}
