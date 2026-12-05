export const SITE_URL = "https://www.yaravaliha-shop.ir";

export const SITE_NAME = "یاراولی‌ها";

export const SITE_TITLE = "یاراولی‌ها | فروشگاه محصولات کمک‌آموزشی";

export const SITE_DESCRIPTION =
  "یاراولی‌ها؛ فروشگاه محصولات و ابزارهای کمک‌آموزشی برای دانش‌آموزان دبستان، شامل فلش‌کارت‌های آموزشی، بازی‌های یادگیری و ابزارهای کمک‌درسی پایه‌های اول تا چهارم.";

export const SITE_OG_IMAGE = {
  url: "/logo.png",
  width: 546,
  height: 524,
  alt: "لوگوی یاراولی‌ها",
};

// در Next.js مقدار openGraph صفحه فرزند جایگزین والد می‌شود، نه ادغام؛
// بنابراین هر صفحه باید آبجکت کامل را بسازد.
export function buildOpenGraph(url: string) {
  return {
    type: "website" as const,
    locale: "fa_IR",
    siteName: SITE_NAME,
    url,
    images: [SITE_OG_IMAGE],
  };
}