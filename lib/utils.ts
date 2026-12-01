export { cn } from "cn";

export function formatToman(tomanAmount: number | string) {
  return (
    new Intl.NumberFormat("fa-IR").format(tomanAmount as number) + " تومان"
  );
}

export function formatPersianDate(date: string | Date) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function paginationGenerator(totalPage: number, currentPage: number) {
  if (totalPage <= 7) {
    return Array.from({ length: totalPage }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, "...", totalPage - 1, totalPage];
  }

  if (currentPage >= totalPage - 2) {
    return [1, 2, "...", totalPage - 2, totalPage - 1, totalPage];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPage,
  ];
}

export function getCurrentTime() {
  return Date.now();
}

export function getSearchVariants(value: string) {
  const normalized = value
    .trim()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ");

  return [normalized, normalized.replace(/ی/g, "ي").replace(/ک/g, "ك")]
    .map((item) =>
      item
        .replace(/[,"'()\\%_*]/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean)
    .filter((item, index, array) => array.indexOf(item) === index);
}

export const PRODUCTS_PER_PAGE = 9;
