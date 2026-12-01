"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import z from "zod";

const feedbackSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "لطفاً نام خود را وارد کنید." })
    .max(50, { message: "نام نمی‌تواند بیشتر از ۵۰ کاراکتر باشد." }),

  message: z
    .string()
    .trim()
    .min(5, { message: "نظر شما باید حداقل ۵ کاراکتر باشد." })
    .max(1000, {
      message: "نظر شما نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد.",
    }),
});

export type FeedbackState = {
  errors?: {
    name?: string[];
    message?: string[];
  };
  message?: string;
  success: boolean;
};

export async function setFeedback(
  _prevState: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  await connection();

  const validatedFields = feedbackSchema.safeParse({
    name: formData.get("name"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const { name, message } = validatedFields.data;

  const supabase = await createSupabaseServerClient();

  const { error } = await supabase.from("site_feedback").insert({
    name,
    message,
  });

  if (error) {
    console.error("Feedback error:", error);

    return {
      success: false,
      message: "مشکلی پیش آمد. لطفاً دوباره تلاش کنید.",
    };
  }

  return {
    success: true,
    message: "نظر شما با موفقیت ثبت شد. ممنون از همراهی شما 💚",
  };
}
