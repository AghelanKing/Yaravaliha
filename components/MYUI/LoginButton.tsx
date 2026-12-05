import { Button } from "../ui/button";
import Link from "next/link";
import { HiOutlineUser } from "react-icons/hi";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { FaRegUser } from "react-icons/fa6";
import { IoIosArrowDown } from "react-icons/io";

import { LayoutDashboard, Package, ShoppingBag } from "lucide-react";
import SignoutButton from "./SignoutButton";
import { getCurrentUserProfile } from "@/lib/data";
import { RiAdminLine } from "react-icons/ri";

async function LoginButton() {
  const { user, profile } = await getCurrentUserProfile();

  if (!user) {
    return (
      <Link href="/login">
        <Button
          variant="outline"
          className="h-9 gap-2 rounded-lg border-primary/25 px-3.5 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
        >
          <HiOutlineUser className="size-5!" />
          ورود و عضویت
        </Button>
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            className="flex w-full items-center justify-center gap-2 border-primary/20 bg-card py-4.5 text-primary shadow-soft hover:border-primary/40 hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-primary/30 md:w-auto rounded-lg!"
          />
        }
      >
        <FaRegUser className="size-4 shrink-0" />

        <span className="hidden text-sm font-semibold max-lg:inline">
          حساب کاربری
        </span>

        <IoIosArrowDown className="size-3 shrink-0" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        dir="rtl"
        sideOffset={10}
        className="z-100! w-60 rounded-2xl border-primary/15 bg-white p-2 shadow-xl shadow-primary/10"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col items-center gap-2 px-3 py-2.5 text-sm font-bold text-primary">
            <FaRegUser className="size-10 bg-secondary p-2 rounded-lg" />
            <span className="truncate text-lg font-semibold">
              {profile
                ? `${profile.first_name} ${profile.last_name}`
                : "حساب کاربری من"}
            </span>

            {profile && (
              <span className="truncate font-semibold text-foreground">
                {`0${profile.phone_number.slice(2)}`}
              </span>
            )}
          </DropdownMenuLabel>

          <DropdownMenuSeparator className="bg-primary/10" />

          {profile.is_admin ? (
            <DropdownMenuItem
              render={<Link href="/profile/admin" />}
              className="cursor-pointer gap-3 rounded-xl px-3 py-3 text-sm font-medium text-foreground transition-colors focus:bg-primary/10 focus:text-primary"
            >
              <RiAdminLine className="size-4 text-primary" />
              پنل مدیریت
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem
              render={<Link href="/profile" />}
              className="cursor-pointer gap-3 rounded-xl px-3 py-3 text-sm font-medium text-foreground transition-colors focus:bg-primary/10 focus:text-primary"
            >
              <LayoutDashboard className="size-4 text-primary" />
              پیشخوان
            </DropdownMenuItem>
          )}

          {!profile?.is_admin && (
            <>
              <DropdownMenuItem
                render={<Link href="/profile/order" />}
                className="cursor-pointer gap-3 rounded-xl px-3 py-3 text-sm font-medium text-foreground transition-colors focus:bg-primary/10 focus:text-primary"
              >
                <Package className="size-4 text-primary" />
                سفارش‌های من
              </DropdownMenuItem>

              <DropdownMenuItem
                render={<Link href="/cart" />}
                className="cursor-pointer gap-3 rounded-xl px-3 py-3 text-sm font-medium text-foreground transition-colors focus:bg-primary/10 focus:text-primary"
              >
                <ShoppingBag className="size-4 text-primary" />
                سبد خرید من
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="my-1.5 bg-primary/10" />

        <SignoutButton />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default LoginButton;
