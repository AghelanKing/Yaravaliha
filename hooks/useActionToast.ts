"use client";

import { useEffect, useRef } from "react";
import { toast } from "@/components/ui/toast";

type ActionToastState = {
  success?: boolean;
  message?: string | null;
  error?: string;
  errors?: Record<string, unknown> | null;
};

type ActionToastOptions = {
  successTitle?: string;
  errorTitle?: string;
  successMessage?: string;
};

function hasFieldErrors(errors: ActionToastState["errors"]) {
  if (!errors) return false;

  return Object.values(errors).some((error) =>
    Array.isArray(error) ? error.length > 0 : Boolean(error),
  );
}

export function useActionToast(
  state: ActionToastState,
  isPending: boolean,
  options: ActionToastOptions = {},
) {
  const wasPending = useRef(false);
  const {
    successTitle = "عملیات با موفقیت انجام شد",
    errorTitle = "عملیات انجام نشد",
    successMessage,
  } = options;

  useEffect(() => {
    if (isPending) {
      wasPending.current = true;
      return;
    }

    if (!wasPending.current) return;
    wasPending.current = false;

    if (state.success === true) {
      toast.add({
        type: "success",
        title: successTitle,
        description: state.message || successMessage,
      });
      return;
    }

    if (hasFieldErrors(state.errors)) return;

    const message = state.message || state.error;
    if (!message) return;

    toast.add({
      type: "error",
      title: errorTitle,
      description: message,
      priority: "high",
    });
  }, [state, isPending, successTitle, errorTitle, successMessage]);
}
