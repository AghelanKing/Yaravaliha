"use client";

import Link from "next/link";
import Logo from "./Logo";
import { Button } from "../ui/button";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { ExpandingSearchDock } from "../ui/search";

const navLinks = [
  { label: "صفحه اصلی", href: "/" },
  { label: "محصولات", href: "/products" },
  { label: "درباره ما", href: "/about" },
  { label: "تماس با ما", href: "/contact" },
];

function Nav({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [isFixed, setIsFixed] = useState<boolean>(false);

  useEffect(() => {
    const handleFixed = () => {
      if (pathname === "/") {
        setIsFixed(window.scrollY > 700);
      } else {
        setIsFixed(window.scrollY > 0);
      }
    };

    handleFixed();

    window.addEventListener("scroll", handleFixed);

    return () => {
      window.removeEventListener("scroll", handleFixed);
    };
  }, [pathname]);

  const handleSearch = (query: string) => {
    router.push(`/products?q=${encodeURIComponent(query)}`);
  };

  return (
    <nav
      className={`${
        isFixed ? "fixed top-3" : "absolute"
      } z-50 flex w-full justify-center transition-all duration-500 ease-in-out`}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-x-2 border-b bg-muted/30 px-4 backdrop-blur-xl transition-all duration-500 ease-in-out sm:px-8 lg:flex-nowrap lg:px-20 ${
          isFixed
            ? "w-[70%] max-lg:w-[calc(100%-1.5rem)] rounded-xl border px-5! py-0!"
            : "w-full rounded-none"
        }`}
      >
        <div className="shrink-0 p-2">
          <Logo width={isFixed ? 50 : 70} height={isFixed ? 45 : 65} />
        </div>

        <ul className="flex max-lg:order-3 max-lg:w-full max-lg:justify-center max-lg:overflow-x-auto lg:gap-x-2">
          {navLinks.map((link) => (
            <Link
              className={`p-2 animateLi hover:text-primary ${
                pathname === link.href ? "active text-primary" : ""
              }`}
              href={link.href}
              key={link.label}
            >
              <li>{link.label}</li>
            </Link>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5">
          <ExpandingSearchDock onSearch={handleSearch} />

          <Link href="/cart">
            <Button
              variant="ghost"
              size="icon"
              className="size-9 rounded-lg text-foreground hover:bg-secondary"
              aria-label="سبد خرید"
            >
              <ShoppingBag className="size-5!" />
            </Button>
          </Link>

          {children}
        </div>
      </div>
    </nav>
  );
}

export default Nav;
