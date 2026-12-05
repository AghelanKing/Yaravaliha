"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { ReactNode } from "react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

function Sheet(props: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root {...props} />;
}

function SheetTrigger(props: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger {...props} />;
}

function SheetClose(props: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close {...props} />;
}

type SheetContentProps = SheetPrimitive.Popup.Props & {
  title: string;
  description?: string;
  footer?: ReactNode;
  bodyClassName?: string;
};

function SheetContent({
  title,
  description,
  footer,
  className,
  bodyClassName,
  children,
  ...props
}: SheetContentProps) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Backdrop className="fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm transition-opacity duration-300 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />

      <SheetPrimitive.Popup
        className={cn(
          "fixed inset-y-0 right-0 z-[70] flex h-dvh w-[86vw] max-w-96 flex-col overflow-hidden border-l border-border bg-background shadow-2xl outline-none",
          "transition-transform duration-300 ease-out data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
          className,
        )}
        {...props}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div className="min-w-0">
            <SheetPrimitive.Title className="truncate text-lg font-bold text-foreground">
              {title}
            </SheetPrimitive.Title>

            {description ? (
              <SheetPrimitive.Description className="mt-0.5 truncate text-xs text-muted-foreground">
                {description}
              </SheetPrimitive.Description>
            ) : null}
          </div>

          <SheetPrimitive.Close
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-9 shrink-0"
                aria-label="بستن منو"
              />
            }
          >
            <X className="size-5" />
          </SheetPrimitive.Close>
        </div>

        <div
          className={cn(
            "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4",
            bodyClassName,
          )}
        >
          {children}
        </div>

        {footer ? (
          <div className="shrink-0 border-t border-border bg-background p-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
            {footer}
          </div>
        ) : null}
      </SheetPrimitive.Popup>
    </SheetPrimitive.Portal>
  );
}

export { Sheet, SheetTrigger, SheetClose, SheetContent };

export type { SheetContentProps };
