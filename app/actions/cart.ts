"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { connection } from "next/server";

export type CartState = {
  message: string;
  success: boolean;
};

export async function addToCart(
  productId: string | undefined,
  _prevState: CartState,
): Promise<CartState> {
  await connection();

  void _prevState;

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      message: "لطفاً ابتدا وارد حساب کاربری شوید.",
    };
  }

  if (!productId) {
    return {
      success: false,
      message: "محصول موردنظر معتبر نیست.",
    };
  }

  const { error } = await supabase.rpc("add_to_cart", {
    p_product_id: productId,
    p_quantity: 1,
  });

  if (error) {
    console.error("Add to cart error:", error);

    if (error.message.includes("INSUFFICIENT_STOCK")) {
      return {
        success: false,
        message: "موجودی این محصول کافی نیست.",
      };
    }

    if (error.message.includes("PRODUCT_NOT_FOUND")) {
      return {
        success: false,
        message: "محصول موردنظر پیدا نشد.",
      };
    }

    return {
      success: false,
      message: "افزودن محصول به سبد خرید با خطا مواجه شد.",
    };
  }

  revalidatePath("/cart");

  return {
    success: true,
    message: "محصول با موفقیت به سبد خرید اضافه شد.",
  };
}

type CartActionState = {
  success: boolean;
  message: string;
};

export async function deleteItemCart(
  productId: string | undefined,
  _prevSate?: CartActionState,
): Promise<CartActionState> {
  await connection();

  void _prevSate;

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      message: "برای حذف محصول ابتدا وارد حساب کاربری شوید.",
    };
  }

  if (!productId) {
    return {
      success: false,
      message: "محصول موردنظر معتبر نیست.",
    };
  }

  const { error } = await supabase
    .from("cart_items")
    .delete()
    .eq("product_id", productId)
    .eq("user_id", user.id);

  if (error) {
    console.error("Delete cart error:", error.message);

    return {
      success: false,
      message: "حذف محصول از سبد خرید با خطا مواجه شد.",
    };
  }

  revalidatePath("/cart");
  revalidatePath(`/products/${productId}`);

  return {
    success: true,
    message: "محصول با موفقیت از سبد خرید حذف شد.",
  };
}

export async function updateQuantityItemCart(
  productId: string | undefined,
  quantity: number,
): Promise<CartActionState & { quantity?: number }> {
  await connection();

  if (!productId) {
    return { success: false, message: "محصول موردنظر معتبر نیست." };
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    return { success: false, message: "تعداد واردشده معتبر نیست." };
  }

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, message: "ابتدا وارد حساب کاربری شوید." };
  }

  // بررسی موجودی واقعی در سمت سرور
  const { data: product, error: productError } = await supabase
    .from("products")
    .select("stock_quantity")
    .eq("id", productId)
    .single();

  if (productError || !product) {
    return { success: false, message: "محصول موردنظر پیدا نشد." };
  }

  if (product.stock_quantity <= 0) {
    return { success: false, message: "این محصول در حال حاضر ناموجود است." };
  }

  if (quantity > product.stock_quantity) {
    return {
      success: false,
      message: `موجودی فعلی محصول ${product.stock_quantity} عدد است.`,
      quantity: product.stock_quantity,
    };
  }

  const { error } = await supabase
    .from("cart_items")
    .update({ quantity })
    .eq("product_id", productId)
    .eq("user_id", user.id);

  if (error) {
    console.error("update cart error:", error.message);
    return {
      success: false,
      message: "ذخیره تعداد انجام نشد. دوباره تلاش کنید.",
    };
  }

  revalidatePath("/cart");
  revalidatePath(`/products/${productId}`);

  return { success: true, message: "", quantity };
}

export async function deleteAllItemCart(
  _prevSate?: CartActionState,
): Promise<CartActionState> {
  await connection();

  void _prevSate;

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      message: "برای حذف همه محصولات ابتدا وارد حساب کاربری شوید.",
    };
  }

  const { error } = await supabase
    .from("cart_items")
    .delete()
    .eq("user_id", user.id);

  if (error) {
    console.error("Delete cart error:", error.message);

    return {
      success: false,
      message: "حذف همه محصولات از سبد خرید با خطا مواجه شد.",
    };
  }

  revalidatePath("/cart");

  return {
    success: true,
    message: "همه محصولات با موفقیت از سبد خرید حذف گردید",
  };
}
