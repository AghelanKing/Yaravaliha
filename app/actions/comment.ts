"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type CommentState = {
  errors?: { rate?: string; comment?: string };
  message?: string;
  success?: boolean;
  values?: { comment?: string };
};

export type DeleteCommentState = {
  message?: string;
  success?: boolean;
};

export async function setComment(
  productId: string | undefined,
  _prevState: CommentState,
  formData: FormData,
): Promise<CommentState> {
  const rate = Number(formData.get("rate"));
  const comment = String(formData.get("comment") ?? "").trim();

  if (!Number.isInteger(rate) || rate < 1 || rate > 5) {
    return {
      errors: { rate: "لطفا امتیاز خود را ثبت کنید" },
      values: { comment },
    };
  }

  if (!comment) {
    return { errors: { comment: "لطفا دیدگاه خود را ثبت کنید" } };
  }

  if (comment.length > 1000) {
    return {
      errors: { comment: "دیدگاه نباید بیشتر از ۱۰۰۰ کاراکتر باشد" },
      values: { comment },
    };
  }

  if (!productId) {
    return { message: "محصول معتبر نیست.", values: { comment } };
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      message: "برای ثبت دیدگاه ابتدا وارد حساب کاربری شوید.",
      values: { comment },
    };
  }

  const { error } = await supabase.from("product_reviews").insert({
    product_id: productId,
    user_id: user.id,
    comment,
    rating: rate,
  });

  if (error) {
    console.error("Set Comment Error:", error.message);

    return {
      message: "ثبت دیدگاه با خطا مواجه شد. دوباره تلاش کنید.",
      values: { comment },
    };
  }

  revalidatePath(`/products/${productId}`);

  return { success: true, message: "دیدگاه شما با موفقیت ثبت شد." };
}

export async function deleteComment(
  commentId: string | undefined,
  productId: string | undefined,
  _prevState: DeleteCommentState,
): Promise<DeleteCommentState> {
  void _prevState;
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      message: "برای حذف دیدگاه باید وارد حساب کاربری شوید.",
    };
  }

  const { error } = await supabase
    .from("product_reviews")
    .delete()
    .eq("id", commentId)
    .eq("product_id", productId)
    .eq("user_id", user.id);

  if (error) {
    console.error("Delete Comment Error:", error.message);

    return {
      success: false,
      message: "حذف دیدگاه با خطا مواجه شد. دوباره تلاش کنید.",
    };
  }

  revalidatePath(`/products/${productId}`);

  return {
    success: true,
    message: "دیدگاه شما با موفقیت حذف شد.",
  };
}

export async function editComment(
  productId: string | undefined,
  commentId: string | undefined,
  _prevState: CommentState,
  formData: FormData,
): Promise<CommentState> {
  const rate = Number(formData.get("rate"));
  const comment = String(formData.get("comment") ?? "").trim();

  if (!Number.isInteger(rate) || rate < 1 || rate > 5) {
    return {
      errors: { rate: "لطفا امتیاز خود را ثبت کنید" },
      values: { comment },
    };
  }

  if (!comment) {
    return { errors: { comment: "لطفا دیدگاه خود را ثبت کنید" } };
  }

  if (comment.length > 1000) {
    return {
      errors: { comment: "دیدگاه نباید بیشتر از ۱۰۰۰ کاراکتر باشد" },
      values: { comment },
    };
  }

  if (!productId) {
    return { message: "محصول معتبر نیست.", values: { comment } };
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      message: "برای ویرایش دیدگاه ابتدا وارد حساب کاربری شوید.",
      values: { comment },
    };
  }

  const { error } = await supabase
    .from("product_reviews")
    .update({
      comment: comment,
      rating: rate,
    })
    .eq("id", commentId)
    .eq("product_id", productId)
    .eq("user_id", user.id);

  if (error) {
    console.error("Set Comment Error:", error.message);

    return {
      message: "ویرایش دیدگاه با خطا مواجه شد. دوباره تلاش کنید.",
      values: { comment },
    };
  }

  revalidatePath(`/products/${productId}`);

  return { success: true, message: "دیدگاه شما با موفقیت ویرایش شد." };
}

export type ReplyState = {
  success: boolean;
  message: string;
};

export async function setReply(
  productId: string | undefined,
  parentReviewId: string | undefined,
  replyToUserId: string | undefined,
  _prevState: ReplyState,
  formData: FormData,
): Promise<ReplyState> {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      message: "برای ثبت پاسخ ابتدا وارد حساب کاربری شوید.",
    };
  }

  if (!productId || !parentReviewId || !replyToUserId) {
    return {
      success: false,
      message: "اطلاعات پاسخ نامعتبر است.",
    };
  }

  const comment = formData.get("comment")?.toString().trim();

  if (!comment || comment.length < 2) {
    return {
      success: false,
      message: "متن پاسخ باید حداقل ۲ کاراکتر باشد.",
    };
  }

  if (comment.length > 1000) {
    return {
      success: false,
      message: "متن پاسخ نباید بیشتر از ۱۰۰۰ کاراکتر باشد.",
    };
  }

  const { data: parentReview, error: parentError } = await supabase
    .from("product_reviews")
    .select("id, user_id")
    .eq("id", parentReviewId)
    .eq("product_id", productId)
    .is("parent_review_id", null)
    .maybeSingle();

  if (parentError || !parentReview) {
    return {
      success: false,
      message: "دیدگاه موردنظر پیدا نشد.",
    };
  }

  const { data: replies, error: repliesError } = await supabase
    .from("product_reviews")
    .select("user_id")
    .eq("parent_review_id", parentReviewId)
    .eq("product_id", productId);

  if (repliesError) {
    console.error("Get Replies Error:", repliesError.message);

    return {
      success: false,
      message: "بررسی اطلاعات پاسخ با خطا مواجه شد.",
    };
  }

  const participants = new Set([
    parentReview.user_id,
    ...(replies ?? []).map((reply) => reply.user_id),
  ]);

  if (!participants.has(replyToUserId)) {
    return {
      success: false,
      message: "شخص موردنظر در این گفت‌وگو حضور ندارد.",
    };
  }

  const { error } = await supabase.from("product_reviews").insert({
    product_id: productId,
    user_id: user.id,
    parent_review_id: parentReviewId,
    reply_to_user_id: replyToUserId,
    rating: null,
    comment,
  });

  if (error) {
    console.error("Set Reply Error:", error.message);

    return {
      success: false,
      message: "ثبت پاسخ با خطا مواجه شد. دوباره تلاش کنید.",
    };
  }

  revalidatePath(`/products/${productId}`);

  return {
    success: true,
    message: "پاسخ شما با موفقیت ثبت شد.",
  };
}
