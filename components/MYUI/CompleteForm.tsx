"use client";

import { useActionState } from "react";
import { Button } from "../ui/button";
import Input from "./Input";
import { completeProfile, InfoState } from "@/app/actions/auth";
import { useActionToast } from "@/hooks/useActionToast";

const initialState: InfoState = {
  errors: {},
  message: null,
};

function CompleteForm() {
  const [state, completeAction, isPending] = useActionState(
    completeProfile,
    initialState,
  );

  useActionToast(state, isPending, {
    errorTitle: "ثبت اطلاعات انجام نشد",
  });

  return (
    <form className="flex flex-col gap-4" action={completeAction}>
      {state.message && (
        <p className="my-3 rounded-xl bg-red-100 p-2 text-red-700">
          {state.message}
        </p>
      )}

      <div className="flex gap-x-2">
        <div className="flex flex-1 flex-col gap-y-1">
          <label className="font-medium text-gray-500" htmlFor="firstName">
            نام:
          </label>

          <Input id="firstName" name="firstName" />

          {state.errors?.firstName?.map((error) => (
            <p key={error} className="my-1 text-sm text-red-700">
              {error}
            </p>
          ))}
        </div>

        <div className="flex flex-1 flex-col gap-y-1">
          <label className="font-medium text-gray-500" htmlFor="lastName">
            نام خانوادگی:
          </label>

          <Input id="lastName" name="lastName" />

          {state.errors?.lastName?.map((error) => (
            <p key={error} className="my-1 text-sm text-red-700">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-y-1">
        <label className="font-medium text-gray-500" htmlFor="email">
          ایمیل (اختیاری):
        </label>

        <Input dir="ltr" id="email" name="email" type="email" />

        {state.errors?.email?.map((error) => (
          <p key={error} className="my-1 text-sm text-red-700">
            {error}
          </p>
        ))}
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="mt-4 w-full py-5.5 text-lg"
      >
        {isPending ? "در حال ثبت اطلاعات..." : "ثبت اطلاعات"}
      </Button>
    </form>
  );
}

export default CompleteForm;
