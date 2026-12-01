"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";

import { Button } from "../ui/button";
import OtpInput, { type OtpInputHandle } from "../ui/InputOTP";
import { resendOtp, verifyOtp } from "@/app/actions/auth";
import { toast } from "@/components/ui/toast";
import { useActionToast } from "@/hooks/useActionToast";

const initialState = { error: "", success: false };

function ConfirmCode() {
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(60);

  const [verifyState, verifyAction, isVerifying] = useActionState(
    verifyOtp,
    initialState,
  );

  useActionToast(verifyState, isVerifying, {
    errorTitle: "تأیید کد انجام نشد",
  });

  const [isResending, startResending] = useTransition();
  const [resendError, setResendError] = useState("");
  const [resendSuccess, setResendSuccess] = useState(false);

  const otpRef = useRef<OtpInputHandle>(null);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setTimeout(() => {
      setSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  function handleResend() {
    setResendError("");
    setResendSuccess(false);

    startResending(async () => {
      try {
        const result = await resendOtp();

        if (result.success) {
          setSeconds(60);
          setCode("");
          otpRef.current?.clear();
          setResendSuccess(true);
          toast.add({
            type: "success",
            title: "کد تأیید جدید ارسال شد",
            description: "کد جدید را وارد کنید.",
          });
        } else {
          setResendError(result.error);
          toast.add({
            type: "error",
            title: "ارسال مجدد کد انجام نشد",
            description: result.error,
            priority: "high",
          });
        }
      } catch {
        const errorMessage = "ارسال مجدد کد با مشکل مواجه شد.";
        setResendError(errorMessage);
        toast.add({
          type: "error",
          title: "ارسال مجدد کد انجام نشد",
          description: errorMessage,
          priority: "high",
        });
      }
    });
  }

  const isPending = isVerifying || isResending;

  return (
    <div className="mt-6 flex w-full flex-col">
      <form action={verifyAction} className="flex flex-col">
        <label className="mb-3 text-sm font-medium text-gray-700">
          کد تأیید فرستاده شده رو وارد کن
        </label>

        <input type="hidden" name="token" value={code} />

        <div dir="ltr">
          <OtpInput
            ref={otpRef}
            length={6}
            mode="numeric"
            autoFocus
            disabled={isPending}
            onChange={setCode}
            className="w-full"
            status={verifyState.error ? "error" : "idle"}
            errorMessage={verifyState.error}
          />
        </div>

        <Button
          type="submit"
          disabled={code.length !== 6 || isPending}
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#008053] text-base font-semibold hover:bg-[#006b46]"
        >
          {isVerifying ? "در حال بررسی..." : "تأیید و ورود"}
        </Button>
      </form>

      <div className="mt-5 flex flex-col items-center gap-2">
        <p className="text-xs text-gray-500">کد رو دریافت نکردی؟</p>

        <Button
          type="button"
          variant="ghost"
          onClick={handleResend}
          disabled={seconds > 0 || isPending}
          className="text-[#008053]"
        >
          {isResending
            ? "در حال ارسال..."
            : seconds > 0
              ? `ارسال مجدد کد (${seconds} ثانیه)`
              : "ارسال مجدد کد"}
        </Button>

        {resendError && <p className="text-xs text-red-500">{resendError}</p>}

        {resendSuccess && (
          <p className="text-xs text-green-600">کد جدید با موفقیت ارسال شد.</p>
        )}
      </div>

      <p className="mt-5 text-center text-xs leading-6 text-gray-400">
        کد تأیید فقط برای احراز هویت شماره موبایل شما استفاده می‌شود.
      </p>
    </div>
  );
}

export default ConfirmCode;
