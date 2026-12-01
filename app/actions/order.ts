"use server";
import z from "zod";
import provincesData from "@/data/provinces.json";
import citiesData from "@/data/cities.json";
import { connection } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const OrderSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(2, { message: "نام باید حداقل ۲ کاراکتر داشته باشد." }),

  last_name: z
    .string()
    .trim()
    .min(2, { message: "نام خانوادگی باید حداقل ۲ کاراکتر داشته باشد." }),

  province_id: z
    .string()
    .min(1, { message: "لطفاً استان را انتخاب کنید." })
    .regex(/^\d+$/, { message: "استان انتخاب‌شده معتبر نیست." }),

  city_id: z
    .string()
    .min(1, { message: "لطفاً شهر را انتخاب کنید." })
    .regex(/^\d+$/, { message: "شهر انتخاب‌شده معتبر نیست." }),

  address: z.string().trim().min(1, { message: "لطفاً آدرس را وارد کنید." }),

  phone: z.string().regex(/^09\d{9}$/, {
    message: "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.",
  }),

  postal_code: z.string().regex(/^\d{10}$/, {
    message: "کد پستی باید دقیقاً ۱۰ رقم باشد.",
  }),
});

export type OrderState = {
  errors?: {
    first_name?: string[];
    last_name?: string[];
    province_id?: string[];
    city_id?: string[];
    address?: string[];
    phone?: string[];
    postal_code?: string[];
  };
  message?: string;
  success: boolean;
  orderId?: string;
};

export async function setOrder(
  _prevState: OrderState,
  formData: FormData,
): Promise<OrderState> {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      message: "ابتدا وارد حساب کاربری شوید.",
    };
  }

  const validatedFields = OrderSchema.safeParse({
    first_name: formData.get("first_name"),
    last_name: formData.get("last_name"),
    province_id: formData.get("province_id"),
    city_id: formData.get("city_id"),
    address: formData.get("address"),
    phone: formData.get("phone"),
    postal_code: formData.get("postal_code"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const {
    first_name,
    last_name,
    province_id,
    city_id,
    address,
    phone,
    postal_code,
  } = validatedFields.data;

  const province = provincesData.find(
    (item) => item.id === Number(province_id),
  );

  if (!province) {
    return {
      success: false,
      message: "استان انتخاب‌شده معتبر نیست.",
    };
  }

  const city = citiesData.find(
    (item) => item.id === Number(city_id) && item.province_id === province.id,
  );

  if (!city) {
    return {
      success: false,
      message: "شهر انتخاب‌شده معتبر نیست.",
    };
  }

  if (province.id === 121 && city.name === "یزد") {
    return {
      success: false,
      message:
        "متأسفیم، امکان ثبت سفارش اینترنتی برای شهر یزد وجود ندارد. لطفاً حضوری مراجعه کنید.",
    };
  }

  const { data: orderId, error } = await supabase.rpc(
    "create_order_from_cart",
    {
      p_recipient_name: `${first_name} ${last_name}`,
      p_phone: phone,
      p_province: province.name,
      p_city: city.name,
      p_address: address,
      p_postal_code: postal_code,
    },
  );

  if (error || !orderId) {
    console.error("Create order error:", error?.message);

    return {
      success: false,
      message: error?.message ?? "ثبت سفارش انجام نشد.",
    };
  }

  return {
    success: true,
    message: "سفارش با موفقیت ثبت شد.",
    orderId,
  };
}
