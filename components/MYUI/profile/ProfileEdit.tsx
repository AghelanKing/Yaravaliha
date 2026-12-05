"use client";

import { useActionState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Modal, { ModalOpen, ModalWindow } from "../Modal";
import Input from "../Input";
import { editProfile, EditState } from "@/app/actions/profile";

const initialState: EditState = {
  success: false,
  message: null,
  errors: {},
};

function ProfileEdit({
  firstName,
  lastName,
}: {
  firstName: string;
  lastName: string;
}) {
  return (
    <Modal>
      <ModalOpen opens="profileEdit">
        <Button className="py-5" variant="outline">
          ویرایش حساب کاربری
        </Button>
      </ModalOpen>

      <ModalWindow width="w-full max-w-md" name="profileEdit">
        <EditProfile firstName={firstName} lastName={lastName} />
      </ModalWindow>
    </Modal>
  );
}

function EditProfile({
  onCloseModal,
  firstName,
  lastName,
}: {
  firstName: string;
  lastName: string;
  onCloseModal?: () => void;
}) {
  const [state, formAction, isPending] = useActionState(
    editProfile,
    initialState,
  );

  useEffect(() => {
    if (state.success) {
      onCloseModal?.();
    }
  }, [state.success, onCloseModal]);

  return (
    <form action={formAction} className="mt-5 flex flex-col gap-6">
      <div className="space-y-2">
        <h2 className="text-xl font-bold">ویرایش پروفایل</h2>
        <p className="text-sm text-muted-foreground">
          اطلاعات حساب کاربری خود را ویرایش کنید.
        </p>
      </div>

      {state.message && (
        <p
          className={`rounded-lg p-3 text-sm ${
            state.success
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {state.message}
        </p>
      )}

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="firstName">
            نام
          </label>

          <Input
            id="firstName"
            name="firstName"
            placeholder="نام خود را وارد کنید"
            defaultValue={firstName}
            disabled={isPending}
          />

          {state.errors?.firstName?.map((error) => (
            <p key={error} className="text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="lastName">
            نام خانوادگی
          </label>

          <Input
            id="lastName"
            name="lastName"
            placeholder="نام خانوادگی خود را وارد کنید"
            defaultValue={lastName}
            disabled={isPending}
          />

          {state.errors?.lastName?.map((error) => (
            <p key={error} className="text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t pt-5">
        <Button
          type="button"
          variant="outline"
          className="py-5"
          onClick={() => onCloseModal?.()}
          disabled={isPending}
        >
          انصراف
        </Button>

        <Button type="submit" className="py-5" disabled={isPending}>
          {isPending ? "در حال ویرایش..." : "ویرایش اطلاعات"}
        </Button>
      </div>
    </form>
  );
}

export default ProfileEdit;
