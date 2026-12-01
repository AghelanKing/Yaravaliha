export type TargetAudience = "دانش‌آموز" | "آموزگار" | "هردو";

export type Product = {
  id: string;
  name: string;
  short_description: string | null;
  content: Record<string, unknown>;
  price: number;
  stock_quantity: number;
  category: string | null;
  target_audience: TargetAudience;
  is_active: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
};

export type Profile = {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  created_at: string;
  phone_number: string;
};

export type ProductImage = {
  id: string;
  product_id: string;
  storage_path: string;
  alt_text: string | null;
  sort_order: number;
  is_primary: boolean;
  created_at: string;
};

export type ProductWithImages = Product & {
  product_images: ProductImage[];
};

export type ProductContentSection = {
  title: string;
  items?: string[];
  pages?: number;
  description?: string;
};

export type ProductContentHighlight = {
  title: string;
  summary?: string;
  description?: string;
};

export type ProductContentContact = {
  name?: string;
  phone?: string;
  message?: string;
};

export type ProductContentData = {
  intro?: string;
  description?: string;
  usage?: string;

  highlight?: ProductContentHighlight;
  sections?: ProductContentSection[];

  total_cards?: number;
  total_pages?: number;
  total_items?: number;

  format?: string;
  shipping_note?: string;

  contact?: ProductContentContact;
};

export type ReviewProfile = {
  id: string;
  first_name: string;
  last_name: string;
};

export type ReviewReply = {
  id: string;
  product_id: string;
  user_id: string;
  parent_review_id: string;
  reply_to_user_id: string;
  comment: string;
  rating: null;
  created_at: string;
  updated_at: string;
  profile: ReviewProfile;
  reply_to_profile: ReviewProfile;
};

export type Province = {
  id: number;
  name: string;
  slug: string;
  tel_prefix: string;
};

export type City = {
  id: number;
  name: string;
  slug: string;
  province_id: number;
  county_id: number;
  district_id: number;
};

export type Option = {
  id: number;
  label: string;
  value: string;
};

export type OrderProps = {
  order: {
    id: string;
    status: string;
    payment_status: string;
    recipient_name: string;
    phone: string;
    province: string;
    city: string;
    address: string;
    postal_code: string;
    subtotal: number;
    shipping_cost: number;
    total: number;
    created_at: string;
    order_items: {
      id: string;
      product_id: string;
      product_name: string;
      unit_price: number;
      quantity: number;
      line_total: number;
      products: {
        product_images: {
          storage_path: string;
          alt_text: string | null;
          is_primary: boolean;
        }[];
      } | null;
    }[];
  };
};
