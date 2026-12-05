"use server";

import {
  ORDER_STATUSES,
  canAdminChangeOrderStatus,
  canCustomerCancelOrder,
  getAdminAllowedTransitions,
  getOrderStatusMeta,
} from "@/components/MYUI/profile/order-status";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { connection } from "next/server";
import z from "zod";

const infoSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(3, { message: "نام باید حداقل ۳ کاراکتر باشد" }),

  lastName: z
    .string()
    .trim()
    .min(3, { message: "نام خانوادگی باید حداقل ۳ کاراکتر باشد" }),
});

export type EditState = {
  errors?: {
    firstName?: string[];
    lastName?: string[];
  };
  message?: string | null;
  success: boolean;
};

export async function editProfile(
  _prevState: EditState,
  formData: FormData,
): Promise<EditState> {
  // Validate form fields
  const validateFields = infoSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
  });

  if (!validateFields.success) {
    return {
      success: false,
      errors: validateFields.error.flatten().fieldErrors,
    };
  }

  // Get Supabase client
  const supabase = await createSupabaseServerClient();

  // Get authenticated user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      message: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
    };
  }

  const { firstName, lastName } = validateFields.data;

  // Update profile
  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      first_name: firstName,
      last_name: lastName,
    })
    .eq("id", user.id);

  if (updateError) {
    console.error("Profile update error:", updateError);

    return {
      success: false,
      message: "ویرایش اطلاعات با خطا مواجه شد. لطفاً دوباره تلاش کنید.",
    };
  }

  revalidatePath("/profile");
  return {
    success: true,
    message: "پروفایل شما با موفقیت ویرایش شد.",
  };
}

export type OrderActionState = {
  success: boolean;
  message: string;
};

const orderIdSchema = z.string().uuid();
const orderStatusSchema = z.enum(ORDER_STATUSES);

const ORDERS_SELECT = "id, status, payment_status";

async function getAuthenticatedUser() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { supabase, user: null };
  }

  return { supabase, user };
}

async function isAdminUser(
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  userId: string,
): Promise<boolean> {
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("is_admin")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    console.error("Check admin role error:", error.message);
    return false;
  }

  return profile?.is_admin === true;
}

export async function cancelOrderByCustomer(
  orderId: string,
): Promise<OrderActionState> {
  await connection();

  const parsedOrderId = orderIdSchema.safeParse(orderId);

  if (!parsedOrderId.success) {
    return { success: false, message: "شناسه سفارش معتبر نیست." };
  }

  const { supabase, user } = await getAuthenticatedUser();

  if (!user) {
    return { success: false, message: "ابتدا وارد حساب کاربری شوید." };
  }

  // مالکیت سفارش در سرور بررسی می‌شود؛ کاربر فقط سفارش خودش را می‌بیند.
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select(ORDERS_SELECT)
    .eq("id", parsedOrderId.data)
    .eq("user_id", user.id)
    .maybeSingle();

  if (orderError) {
    console.error("Get order for cancel error:", orderError.message);

    return {
      success: false,
      message: "دریافت اطلاعات سفارش با خطا مواجه شد.",
    };
  }

  if (!order) {
    return { success: false, message: "سفارش موردنظر پیدا نشد." };
  }

  if (!canCustomerCancelOrder(order.status)) {
    return {
      success: false,
      message: `لغو سفارش در وضعیت «${getOrderStatusMeta(order.status).title}» امکان‌پذیر نیست.`,
    };
  }

  const { data: updatedOrders, error: updateError } = await supabase
    .from("orders")
    .update({ status: "cancelled" })
    .eq("id", order.id)
    .eq("user_id", user.id)
    .eq("status", order.status)
    .select("id");

  if (updateError) {
    console.error("Cancel order error:", updateError.message);

    return {
      success: false,
      message: "لغو سفارش انجام نشد. لطفاً دوباره تلاش کنید.",
    };
  }

  if (!updatedOrders || updatedOrders.length === 0) {
    return {
      success: false,
      message: "وضعیت سفارش تغییر کرده است. لطفاً صفحه را تازه کنید.",
    };
  }

  revalidatePath("/profile");
  revalidatePath("/profile/order");
  revalidatePath(`/profile/order/${order.id}`);

  // لغو سفارش به معنی بازپرداخت وجه نیست؛ payment_status دست‌نخورده می‌ماند.
  return {
    success: true,
    message: "سفارش شما با موفقیت لغو شد.",
  };
}

export async function changeOrderStatusByAdmin(
  orderId: string,
  nextStatus: string,
): Promise<OrderActionState> {
  await connection();

  const parsedOrderId = orderIdSchema.safeParse(orderId);

  if (!parsedOrderId.success) {
    return { success: false, message: "شناسه سفارش معتبر نیست." };
  }

  const parsedStatus = orderStatusSchema.safeParse(nextStatus);

  if (!parsedStatus.success) {
    return { success: false, message: "وضعیت درخواستی معتبر نیست." };
  }

  const { supabase, user } = await getAuthenticatedUser();

  if (!user) {
    return { success: false, message: "ابتدا وارد حساب کاربری شوید." };
  }

  // نقش مدیر فقط از پروفایل واقعی کاربر در دیتابیس خوانده می‌شود.
  if (!(await isAdminUser(supabase, user.id))) {
    return {
      success: false,
      message: "شما اجازه مدیریت سفارش‌ها را ندارید.",
    };
  }

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select(ORDERS_SELECT)
    .eq("id", parsedOrderId.data)
    .maybeSingle();

  if (orderError) {
    console.error("Get order for status change error:", orderError.message);

    return {
      success: false,
      message: "دریافت اطلاعات سفارش با خطا مواجه شد.",
    };
  }

  if (!order) {
    return { success: false, message: "سفارش موردنظر پیدا نشد." };
  }

  if (!canAdminChangeOrderStatus(order.status, parsedStatus.data)) {
    const allowedTransitions = getAdminAllowedTransitions(order.status);

    return {
      success: false,
      message:
        allowedTransitions.length > 0
          ? `تغییر وضعیت از «${getOrderStatusMeta(order.status).title}» به «${getOrderStatusMeta(parsedStatus.data).title}» مجاز نیست.`
          : "این سفارش در وضعیت نهایی قرار دارد و قابل تغییر نیست.",
    };
  }

  const { data: updatedOrders, error: updateError } = await supabase
    .from("orders")
    .update({ status: parsedStatus.data })
    .eq("id", order.id)
    .eq("status", order.status)
    .select("id");

  if (updateError) {
    console.error("Change order status error:", updateError.message);

    return {
      success: false,
      message: "تغییر وضعیت سفارش انجام نشد. لطفاً دوباره تلاش کنید.",
    };
  }

  if (!updatedOrders || updatedOrders.length === 0) {
    return {
      success: false,
      message: "وضعیت سفارش تغییر کرده است. لطفاً صفحه را تازه کنید.",
    };
  }

  revalidatePath("/profile");
  revalidatePath("/profile/order");
  revalidatePath(`/profile/order/${order.id}`);
  revalidatePath("/profile/admin");
  revalidatePath(`/profile/admin/order/${order.id}`);

  return {
    success: true,
    message: `وضعیت سفارش به «${getOrderStatusMeta(parsedStatus.data).title}» تغییر کرد.`,
  };
}
