"use client";

import {
  cancelOrderByCustomer,
  changeOrderStatusByAdmin,
  type OrderActionState,
} from "@/app/actions/profile";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { TbPackage, TbTruckDelivery, TbX } from "react-icons/tb";
import Modal, { ModalOpen, ModalWindow } from "../Modal";
import {
  canAdminCancelOrder,
  canCustomerCancelOrder,
  getAdminStatusTransitions,
  getOrderStatusActionLabel,
  getOrderStatusMeta,
} from "./order-status";

type OrderActionsProps = {
  orderId: string;
  status: string;
  isAdmin: boolean;
};

type ConfirmDialogProps = {
  title: string;
  description: string;
  confirmLabel: string;
  isPending: boolean;
  variant?: "default" | "destructive";
  onConfirm: () => Promise<OrderActionState>;
  onCloseModal?: () => void;
};

function ConfirmDialog({
  title,
  description,
  confirmLabel,
  isPending,
  variant = "default",
  onConfirm,
  onCloseModal,
}: ConfirmDialogProps) {
  async function handleConfirm() {
    const result = await onConfirm();

    if (result.success) {
      onCloseModal?.();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold">{title}</h2>

      <p className="text-sm leading-7 text-muted-foreground">{description}</p>

      <div className="flex w-full items-center justify-end gap-x-1">
        <Button
          type="button"
          onClick={onCloseModal}
          disabled={isPending}
          className="px-4 py-5"
          variant="outline"
        >
          انصراف
        </Button>

        <Button
          type="button"
          onClick={handleConfirm}
          disabled={isPending}
          className="px-5 py-5"
          variant={variant}
        >
          {isPending ? "درحال انجام..." : confirmLabel}
        </Button>
      </div>
    </div>
  );
}

function OrderActions({ orderId, status, isAdmin }: OrderActionsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [pendingKey, setPendingKey] = useState<string | null>(null);

  const statusTransitions = isAdmin ? getAdminStatusTransitions(status) : [];
  const canCancel = isAdmin
    ? canAdminCancelOrder(status)
    : canCustomerCancelOrder(status);

  if (statusTransitions.length === 0 && !canCancel) {
    return null;
  }

  function runAction(
    key: string,
    action: () => Promise<OrderActionState>,
    successTitle: string,
  ): Promise<OrderActionState> {
    setPendingKey(key);

    return new Promise<OrderActionState>((resolve) => {
      startTransition(async () => {
        try {
          const result = await action();

          toast.add(
            result.success
              ? {
                  type: "success",
                  title: successTitle,
                  description: result.message,
                }
              : {
                  type: "error",
                  title: "انجام عملیات ممکن نشد",
                  description: result.message,
                  priority: "high",
                },
          );

          if (result.success) {
            router.refresh();
          }

          resolve(result);
        } catch {
          const message = "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.";

          toast.add({
            type: "error",
            title: "انجام عملیات ممکن نشد",
            description: message,
            priority: "high",
          });

          resolve({ success: false, message });
        } finally {
          setPendingKey(null);
        }
      });
    });
  }

  const cancelDescription = isAdmin
    ? "با لغو این سفارش، وضعیت آن به «سفارش لغو شده» تغییر می‌کند. لغو سفارش به معنی بازپرداخت وجه نیست و بازپرداخت فقط پس از انجام واقعی آن ثبت می‌شود."
    : "با لغو این سفارش، وضعیت آن به «سفارش لغو شده» تغییر می‌کند. لغو سفارش به معنی بازپرداخت وجه نیست؛ اگر پرداخت انجام شده باشد، برای پیگیری بازگشت وجه باید با فروشگاه تماس بگیرید.";

  return (
    <section className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
      {statusTransitions.map((nextStatus) => (
        <Modal key={`${orderId}-${nextStatus}`}>
          <ModalOpen opens={`order-status-${nextStatus}`}>
            <Button
              type="button"
              disabled={isPending}
              className="px-5 py-5"
              variant="default"
            >
              {nextStatus === "shipped" ? (
                <TbTruckDelivery aria-hidden className="size-4" />
              ) : (
                <TbPackage aria-hidden className="size-4" />
              )}

              {getOrderStatusActionLabel(nextStatus)}
            </Button>
          </ModalOpen>

          <ModalWindow name={`order-status-${nextStatus}`} width="w-[92%] max-w-md" height="h-auto">
            <ConfirmDialog
              title={getOrderStatusActionLabel(nextStatus)}
              description={`وضعیت سفارش از «${getOrderStatusMeta(status).title}» به «${getOrderStatusMeta(nextStatus).title}» تغییر می‌کند.`}
              confirmLabel="تأیید تغییر وضعیت"
              isPending={isPending && pendingKey === `status-${nextStatus}`}
              onConfirm={() =>
                runAction(
                  `status-${nextStatus}`,
                  () => changeOrderStatusByAdmin(orderId, nextStatus),
                  "وضعیت سفارش تغییر کرد",
                )
              }
            />
          </ModalWindow>
        </Modal>
      ))}

      {canCancel && (
        <Modal key={`${orderId}-cancel`}>
          <ModalOpen opens="cancel-order">
            <Button
              type="button"
              disabled={isPending}
              className="px-5 py-5"
              variant="destructive"
            >
              <TbX aria-hidden className="size-4" />

              لغو سفارش
            </Button>
          </ModalOpen>

          <ModalWindow name="cancel-order" width="w-[92%] max-w-md" height="h-auto">
            <ConfirmDialog
              title="لغو سفارش"
              description={cancelDescription}
              confirmLabel="بله، لغو کن"
              isPending={isPending && pendingKey === "cancel"}
              variant="destructive"
              onConfirm={() =>
                runAction(
                  "cancel",
                  () =>
                    isAdmin
                      ? changeOrderStatusByAdmin(orderId, "cancelled")
                      : cancelOrderByCustomer(orderId),
                  "سفارش لغو شد",
                )
              }
            />
          </ModalWindow>
        </Modal>
      )}
    </section>
  );
}

export default OrderActions;
