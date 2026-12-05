"use client";

import { useState } from "react";
import { ChevronLeft, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import SideNavContent from "./SideNavContent";

function ProfileMobileMenu({
  firstName,
  lastName,
  phoneNumber,
  isAdmin,
}: {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  isAdmin: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="outline"
              className="flex h-11 w-full items-center justify-between rounded-xl border-primary/25 px-3 text-sm font-semibold text-primary"
            />
          }
        >
          <span className="flex items-center gap-2">
            <LayoutDashboard className="size-4" />
            منوی پیشخوان
          </span>

          <ChevronLeft className="size-4 -rotate-90" />
        </SheetTrigger>

        <SheetContent title="منوی پیشخوان">
          <div
            onClickCapture={(event) => {
              if ((event.target as HTMLElement).closest("a")) setOpen(false);
            }}
          >
            <SideNavContent
              firstName={firstName}
              lastName={lastName}
              phoneNumber={phoneNumber}
              isAdmin={isAdmin}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default ProfileMobileMenu;
