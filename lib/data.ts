import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "./supabase";
import { getSearchVariants, PRODUCTS_PER_PAGE } from "./utils";
import { connection } from "next/server";
import { createSupabaseServerClient } from "./supabase/server";
import type { OrderProps } from "./difintions";

export async function getProducts(
  page: number = 1,
  category: string = "all",
  minPrice: number = 0,
  maxPrice: number = 2000000,
  target: string | null = null,
  available: string | null = null,
  selected: string | null = null,
  searchTerm: string = "",
) {
  "use cache";

  cacheLife("hours");
  cacheTag("products");

  const offset = (page - 1) * PRODUCTS_PER_PAGE;

  let query = supabase.from("products").select("*").eq("is_active", true);

  if (category !== "all") {
    query = query.eq("category", category);
  }

  if (minPrice) {
    query = query.gte("price", minPrice);
  }

  if (maxPrice) {
    query = query.lte("price", maxPrice);
  }

  if (target) {
    query = query.eq("target_audience", target);
  }

  if (available) {
    query = query.gt("stock_quantity", 0);
  }

  if (selected) {
    query = query.eq("is_featured", true);
  }

  // جست‌وجو در نام و توضیحات کوتاه محصول
  const searchVariants = getSearchVariants(searchTerm);

  if (searchVariants.length > 0) {
    const searchConditions = searchVariants.flatMap((term) => [
      `name.ilike.%${term}%`,
      `short_description.ilike.%${term}%`,
    ]);

    query = query.or(searchConditions.join(","));
  }

  const { data, error } = await query
    .order("created_at", { ascending: true })
    .range(offset, offset + PRODUCTS_PER_PAGE - 1);

  if (error) {
    console.error("Supabase Error:", error.message);
    return [];
  }

  return data;
}

export async function ProductsCount(
  category: string = "all",
  minPrice: number = 0,
  maxPrice: number = 2000000,
  target: string | null = null,
  available: string | null = null,
  selected: string | null = null,
  searchTerm: string = "",
) {
  "use cache";

  cacheLife("hours");
  cacheTag("products");

  let query = supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .eq("is_active", true);

  if (category !== "all") {
    query = query.eq("category", category);
  }

  if (minPrice) {
    query = query.gte("price", minPrice);
  }

  if (maxPrice) {
    query = query.lte("price", maxPrice);
  }

  if (target) {
    query = query.eq("target_audience", target);
  }

  if (available) {
    query = query.gt("stock_quantity", 0);
  }

  if (selected) {
    query = query.eq("is_featured", true);
  }

  // جست‌وجو در نام و توضیحات کوتاه محصول
  const searchVariants = getSearchVariants(searchTerm);

  if (searchVariants.length > 0) {
    const searchConditions = searchVariants.flatMap((term) => [
      `name.ilike.%${term}%`,
      `short_description.ilike.%${term}%`,
    ]);

    query = query.or(searchConditions.join(","));
  }

  const { count, error } = await query;

  if (error) {
    console.error("Supabase Error:", error.message);
    return 0;
  }

  return count ?? 0;
}

export async function getProductImages(productId: string) {
  "use cache";

  cacheLife("hours");
  cacheTag("productImages", `productImages-${productId}`);

  const { data, error } = await supabase
    .from("product_images")
    .select("*")
    .eq("product_id", productId)
    .eq("is_primary", true)
    .maybeSingle();

  if (error) {
    console.error("Supabase Error:", error.message);
    return null;
  }

  if (!data) return null;

  const { data: imageData } = supabase.storage
    .from("product-images")
    .getPublicUrl(data.storage_path);

  return {
    ...data,
    image_url: imageData.publicUrl,
  };
}

export async function getProduct(productId: string | undefined) {
  "use cache";

  cacheLife("hours");
  cacheTag("product", `product-${productId}`);

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", productId);

  if (error) {
    console.error("Supabase Error:", error.message);
    return null;
  }

  return data;
}

export async function getProductImage(productId?: string) {
  "use cache";

  cacheLife("hours");
  cacheTag("productImages", `productImages-${productId}`);

  const { data, error } = await supabase
    .from("product_images")
    .select("id, storage_path, alt_text, sort_order, is_primary")
    .eq("product_id", productId)
    .order("is_primary", { ascending: false })
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Supabase Error:", error.message);
    return [];
  }

  return data.map((image) => {
    const { data: imageData } = supabase.storage
      .from("product-images")
      .getPublicUrl(image.storage_path);

    return {
      ...image,
      image_url: imageData.publicUrl,
    };
  });
}

export async function getCurrentUserProfile() {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { user: null, profile: null };
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Profile Error:", error.message);
    return { user, profile: null };
  }

  return { user, profile };
}

export async function getOrder(orderId: string) {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { user: null, order: null };
  }

  const { data: order, error } = await supabase
    .from("orders")
    .select("id, total, payment_status, status, expires_at")
    .eq("id", orderId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Get order error:", error.message);
    return { user, order: null };
  }

  return { user, order };
}

export async function getProductReviews(productId: string, page = 1) {
  await connection();

  const supabase = await createSupabaseServerClient();

  const pageSize = 10;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const {
    data: mainReviews,
    error: reviewsError,
    count,
  } = await supabase
    .from("product_reviews")
    .select("*", { count: "exact" })
    .eq("product_id", productId)
    .is("parent_review_id", null)
    .order("created_at", { ascending: false })
    .range(from, to);

  if (reviewsError) throw reviewsError;

  const totalReviews = count ?? 0;
  const totalPages = Math.ceil(totalReviews / pageSize);

  const { data: ratings, error: ratingsError } = await supabase
    .from("product_reviews")
    .select("rating")
    .eq("product_id", productId)
    .is("parent_review_id", null)
    .not("rating", "is", null);

  if (ratingsError) throw ratingsError;

  const averageRating =
    ratings && ratings.length > 0
      ? ratings.reduce((sum, review) => sum + (review.rating ?? 0), 0) /
        ratings.length
      : 0;

  if (!mainReviews?.length) {
    return {
      reviews: [],
      totalPages,
      totalReviews,
      averageRating,
    };
  }

  const mainReviewIds = mainReviews.map((review) => review.id);

  const { data: replies, error: repliesError } = await supabase
    .from("product_reviews")
    .select("*")
    .eq("product_id", productId)
    .in("parent_review_id", mainReviewIds)
    .order("created_at", { ascending: true });

  if (repliesError) throw repliesError;

  const allReviews = [...mainReviews, ...(replies ?? [])];

  const profileIds = [
    ...new Set(
      allReviews.flatMap((review) =>
        [review.user_id, review.reply_to_user_id].filter(
          (id): id is string => id !== null,
        ),
      ),
    ),
  ];

  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id, first_name, last_name")
    .in("id", profileIds);

  if (profilesError) throw profilesError;

  const profilesMap = new Map(
    (profiles ?? []).map((profile) => [profile.id, profile]),
  );

  const reviewsWithProfiles = allReviews.map((review) => ({
    ...review,
    profile: profilesMap.get(review.user_id) ?? null,
    reply_to_profile: review.reply_to_user_id
      ? (profilesMap.get(review.reply_to_user_id) ?? null)
      : null,
  }));

  const reviewsWithReplies = reviewsWithProfiles
    .filter((review) => review.parent_review_id === null)
    .map((review) => ({
      ...review,
      replies: [] as typeof reviewsWithProfiles,
    }));

  const reviewsMap = new Map(
    reviewsWithReplies.map((review) => [review.id, review]),
  );

  for (const review of reviewsWithProfiles) {
    if (review.parent_review_id === null) continue;

    const parentReview = reviewsMap.get(review.parent_review_id);

    if (parentReview) {
      parentReview.replies.push(review);
    }
  }

  return {
    reviews: reviewsWithReplies,
    totalPages,
    totalReviews,
    averageRating,
  };
}

export async function getCartItems() {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return [];
  }

  const { data: cart, error: cartError } = await supabase
    .from("cart_items")
    .select(
      `
      id,
      quantity,
      created_at,
      product:products!cart_items_product_id_fkey (
        id,
        name,
        price,
        short_description,
        stock_quantity,
        images:product_images!product_images_product_id_fkey (
          storage_path,
          alt_text
        )
      )
    `,
    )
    .eq("user_id", user.id)
    .eq("product.images.is_primary", true)
    .order("created_at", { ascending: false });

  if (cartError) {
    console.error("Get cart error:", cartError.message);
    return [];
  }

  return (cart ?? []).map((item) => {
    const product = Array.isArray(item.product)
      ? item.product[0]
      : item.product;

    const primaryImage = Array.isArray(product?.images)
      ? product.images[0]
      : product?.images;

    return {
      id: item.id,
      quantity: item.quantity,
      created_at: item.created_at,
      product: product
        ? {
            id: product.id,
            name: product.name,
            price: product.price,
            short_description: product.short_description,
            stock_quantity: product.stock_quantity,
            image_url: primaryImage
              ? supabase.storage
                  .from("product-images")
                  .getPublicUrl(primaryImage.storage_path).data.publicUrl
              : null,
            image_alt: primaryImage?.alt_text ?? product.name,
          }
        : null,
    };
  });
}

export async function getOrdersStats() {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  const emptyStats = {
    total: 0,
    successful: 0,
    unsuccessful: 0,
    current: 0,
  };

  if (authError || !user) {
    return emptyStats;
  }

  const [
    { count: total, error: totalError },
    { count: successful, error: successfulError },
    { count: unsuccessful, error: unsuccessfulError },
    { data: current, error: currentError },
  ] = await Promise.all([
    supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id),

    supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "delivered"),

    supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .in("status", ["cancelled", "failed", "refunded"]),

    supabase
      .from("orders")
      .select(
        `
    *,
    order_items (
      *,
      products (
        product_images (
          storage_path,
          alt_text
        )
      )
    )
  `,
      )
      .eq("user_id", user.id)
      .not("status", "in", '("cancelled","delivered","failed","refunded")')
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  if (totalError || successfulError || unsuccessfulError || currentError) {
    console.error("Error fetching orders stats:", {
      totalError,
      successfulError,
      unsuccessfulError,
      currentError,
    });

    return emptyStats;
  }

  return {
    total: total ?? 0,
    successful: successful ?? 0,
    unsuccessful: unsuccessful ?? 0,
    current: current,
  };
}

export async function getUserOrders() {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  const emptyOrders = {
    all: [],
    current: [],
    refunded: [],
    delivered: [],
    cancelled: [],
    failed: [],
  };

  if (authError || !user) {
    return emptyOrders;
  }

  const { data, error } = await supabase
    .from("orders")
    .select(
      `
        *,
        order_items (
          *,
          products (
            product_images (
              storage_path,
              alt_text,
              is_primary
            )
          )
        )
      `,
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching orders:", error.message);
    return emptyOrders;
  }

  const orders = data ?? [];

  return {
    all: orders,

    current: orders.filter(
      (order) =>
        !["delivered", "failed", "refunded", "cancelled"].includes(
          order.status,
        ),
    ),

    refunded: orders.filter((order) => order.status === "refunded"),

    delivered: orders.filter((order) => order.status === "delivered"),

    cancelled: orders.filter((order) => order.status === "cancelled"),

    failed: orders.filter((order) => order.status === "failed"),
  };
}

export async function getUserOrder(
  orderId?: string,
): Promise<OrderProps["order"][]> {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return [];
  }

  const { data, error } = await supabase
    .from("orders")
    .select(
      `
    *,
    order_items (
      *,
      products (
        product_images (
          storage_path,
          alt_text,
          is_primary
        )
      )
    )
  `,
    )
    .eq("user_id", user.id)
    .eq("id", orderId);

  if (error) {
    console.error("Error fetching orders:", error.message);

    return [];
  }

  return data ?? [];
}

export async function getOrders() {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return [];
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("is_admin")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError) {
    console.error("Profile Error:", profileError.message);
    return [];
  }

  if (!profile?.is_admin) {
    return [];
  }

  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      *,
      order_items (
        *,
        products (
          product_images (
            storage_path,
            alt_text,
            is_primary
          )
        )
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching orders:", error.message);
    return [];
  }

  // صفر ردیف برای ادمین یعنی RLS سفارش‌های دیگران را فیلتر کرده است، نه اینکه سفارشی وجود ندارد.
  if (!data || data.length === 0) {
    console.warn(
      "getOrders: admin sees 0 orders. Verify the admin SELECT policy on public.orders (and public.order_items).",
    );
  }

  return data ?? [];
}

export async function getAdminOrder(orderId: string) {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { user: null, isAdmin: false, order: null };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("is_admin")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError) {
    console.error("Profile Error:", profileError.message);
    return { user, isAdmin: false, order: null };
  }

  const isAdmin = profile?.is_admin === true;

  if (!isAdmin) {
    return { user, isAdmin, order: null };
  }

  const { data, error } = await supabase
    .from("orders")
    .select(
      `
        *,
        order_items (
          *,
          products (
            product_images (
              storage_path,
              alt_text,
              is_primary
            )
          )
        )
      `,
    )
    .eq("id", orderId)
    .maybeSingle();

  if (error) {
    console.error("Error fetching order:", error.message);
    return { user, isAdmin, order: null };
  }

  return {
    user,
    isAdmin,
    order: (data ?? null) as OrderProps["order"] | null,
  };
}

export async function getSitemapProducts() {
  "use cache";

  cacheLife("hours");
  cacheTag("products");

  const { data, error } = await supabase
    .from("products")
    .select("id, updated_at")
    .eq("is_active", true);

  if (error) {
    console.error("Supabase Error:", error.message);
    return [];
  }

  return data ?? [];
}
