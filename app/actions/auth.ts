"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

const infoSchema = z.object({
  firstName: z.string().min(3, { message: "نام را وارد کنید" }),
  lastName: z.string().min(3, { message: "نام خانوادگی را وارد کنید" }),
  email: z.string().optional().nullable(),
});

export type AuthActionState = {
  error: string;
  success?: boolean;
};

export type InfoState = {
  errors?: {
    firstName?: string[];
    lastName?: string[];
    email?: string[];
  };
  message?: string | null;
};

function normalizeIranPhone(value: string) {
  const digits = value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/\D/g, "");

  let phone = "";

  if (digits.startsWith("0098")) {
    phone = `+${digits.slice(2)}`;
  } else if (digits.startsWith("98")) {
    phone = `+${digits}`;
  } else if (digits.startsWith("0")) {
    phone = `+98${digits.slice(1)}`;
  } else if (digits.startsWith("9")) {
    phone = `+98${digits}`;
  }

  if (!/^\+989\d{9}$/.test(phone)) {
    return null;
  }

  return phone;
}

export async function sendOtp(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const rawPhone = formData.get("phoneNumber");

  if (typeof rawPhone !== "string") {
    return { error: "شماره موبایل معتبر نیست." };
  }

  const phone = normalizeIranPhone(rawPhone);

  if (!phone) {
    return {
      error: "لطفاً یک شماره موبایل معتبر وارد کنید.",
    };
  }

  const supabase = await createSupabaseServerClient();

  const { error } = await supabase.auth.signInWithOtp({
    phone,
    options: {
      shouldCreateUser: true,
    },
  });

  if (error) {
    console.log(error);
    return {
      error: "ارسال کد تأیید با مشکل مواجه شد. لطفاً دوباره تلاش کنید.",
    };
  }

  const cookieStore = await cookies();

  cookieStore.set("pending-phone", phone, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/login",
    maxAge: 10 * 60,
  });

  redirect("/login/confirm");
}

export async function verifyOtp(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const token = formData.get("token");

  if (typeof token !== "string" || !/^\d{6}$/.test(token)) {
    return { error: "لطفاً کد تأیید شش رقمی را وارد کنید." };
  }

  const cookieStore = await cookies();
  const phone = cookieStore.get("pending-phone")?.value;

  if (!phone) {
    return {
      error: "مهلت تأیید کد به پایان رسیده است. دوباره درخواست کد بدهید.",
    };
  }

  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase.auth.verifyOtp({
    phone,
    token,
    type: "sms",
  });

  if (error || !data.user) {
    console.error("OTP verification error:", error);

    return {
      error: "کد تأیید اشتباه یا منقضی شده است.",
    };
  }

  cookieStore.delete("pending-phone");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", data.user.id)
    .maybeSingle();

  if (profileError) {
    console.error("Profile lookup error:", profileError);

    return {
      error: "بررسی اطلاعات حساب کاربری با مشکل مواجه شد.",
    };
  }

  if (profile) {
    redirect("/");
  }

  redirect("/complete-profile");
}

export async function resendOtp(): Promise<AuthActionState> {
  const cookieStore = await cookies();
  const phone = cookieStore.get("pending-phone")?.value;

  if (!phone) {
    return {
      error:
        "مهلت درخواست کد به پایان رسیده. دوباره شماره موبایل را وارد کنید.",
    };
  }

  const supabase = await createSupabaseServerClient();

  const { error } = await supabase.auth.signInWithOtp({
    phone,
    options: {
      shouldCreateUser: true,
    },
  });

  if (error) {
    console.error("Resend OTP error:", error);

    return {
      error: "ارسال مجدد کد انجام نشد. لطفاً کمی بعد تلاش کنید.",
    };
  }

  return { error: "", success: true };
}

export async function completeProfile(
  _prevState: InfoState,
  formData: FormData,
): Promise<InfoState> {
  const validateFields = infoSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
  });

  if (!validateFields.success) {
    return {
      errors: validateFields.error.flatten().fieldErrors,
    };
  }

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      message: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
    };
  }

  const { firstName, lastName, email } = validateFields.data;

  const { error: insertError } = await supabase.from("profiles").insert({
    id: user.id,
    first_name: firstName,
    last_name: lastName,
    phone_number: user.phone,
    email: email || null,
  });

  if (insertError) {
    console.error("Profile insert error:", insertError);

    return {
      message: "ثبت اطلاعات با خطا مواجه شد. لطفاً دوباره تلاش کنید.",
    };
  }

  redirect("/");
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error: "خروج از حساب انجام نشد." };
  }

  redirect("/");
}
