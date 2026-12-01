import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { OrderItemData } from "./order-status";

export type OrderItemView = {
  item: OrderItemData;
  imageUrl: string | null;
  imageAlt: string;
};

const PRODUCT_IMAGES_BUCKET = "product-images";

export async function getOrderItemViews(
  items: OrderItemData[],
): Promise<OrderItemView[]> {
  if (items.length === 0) {
    return [];
  }

  const supabase = await createSupabaseServerClient();

  return items.map((item) => {
    const images = item.products?.product_images ?? [];
    const image = images.find(({ is_primary }) => is_primary) ?? images[0];

    return {
      item,
      imageAlt: image?.alt_text || item.product_name,
      imageUrl: image
        ? supabase.storage
            .from(PRODUCT_IMAGES_BUCKET)
            .getPublicUrl(image.storage_path).data.publicUrl
        : null,
    };
  });
}
