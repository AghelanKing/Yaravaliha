import { Button } from "@/components/ui/button";
import { getCurrentUserProfile } from "@/lib/data";
import { notFound } from "next/navigation";
import { FaRegUser } from "react-icons/fa6";
import NavLinks from "./NavLinks";

export type NavLinks = {
  label: string;
  href: string;
  forAdmin: boolean;
};

async function SideNav() {
  const { user, profile } = await getCurrentUserProfile();

  if (!user || !profile) {
    notFound();
  }

  return (
    <aside className="h-115 w-[20%] rounded-xl border border-border p-2">
      <div className="flex flex-col items-center gap-2 px-3 py-4 text-sm font-bold text-primary">
        <div className="flex items-center gap-x-3">
          <FaRegUser className="size-12 rounded-lg bg-secondary p-2" />

          {profile.is_admin && (
            <span className="rounded-full bg-violet-200 px-3 py-1 text-violet-600">
              مدیر
            </span>
          )}
        </div>

        <span className="truncate text-xl font-semibold">
          {`${profile.first_name} ${profile.last_name}`}
        </span>

        <span className="truncate text-lg font-semibold text-foreground">
          {`0${profile.phone_number.slice(2)}`}
        </span>
      </div>

      <NavLinks isAdmin={profile.is_admin} />

      <div className="mt-6 flex flex-col gap-2">
        <Button className={"py-5"} variant={"outline"}>
          ویرایش حساب کاربری
        </Button>
        <Button className={"py-5"} variant={"destructive"}>
          حذف کامل حساب کاربری
        </Button>
        <Button className={"py-5"} variant={"destructive"}>
          خروج از حساب کاربری
        </Button>
      </div>
    </aside>
  );
}

export default SideNav;
