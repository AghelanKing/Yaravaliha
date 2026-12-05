"use client";

import Link from "next/link";
import Logo from "./Logo";
import { Button } from "../ui/button";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, ReactNode, useEffect, useState } from "react";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { ExpandingSearchDock } from "../ui/search";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";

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
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [mobileQuery, setMobileQuery] = useState<string>("");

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

  const handleMobileSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = mobileQuery.trim();

    setMobileQuery("");
    setIsMenuOpen(false);
    router.push(query ? `/products?q=${encodeURIComponent(query)}` : "/products");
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

        <ul className="hidden items-center lg:flex lg:gap-x-2">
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
          <div className="max-lg:hidden">
            <ExpandingSearchDock onSearch={handleSearch} />
          </div>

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

          <div className="max-lg:hidden">{children}</div>

          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-10 rounded-lg text-foreground hover:bg-secondary lg:hidden"
                  aria-label="باز کردن منو"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>

            <SheetContent title="منوی اصلی">
              <div
                className="flex flex-col gap-5"
                onClickCapture={(event) => {
                  if ((event.target as HTMLElement).closest("a")) {
                    setIsMenuOpen(false);
                  }
                }}
              >
                <form
                  onSubmit={handleMobileSearch}
                  className="flex items-center gap-2"
                >
                  <input
                    type="search"
                    value={mobileQuery}
                    onChange={(event) => setMobileQuery(event.target.value)}
                    placeholder="جست‌وجوی محصول..."
                    aria-label="جست‌وجوی محصول"
                    className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none transition focus:border-primary"
                  />

                  <Button
                    type="submit"
                    size="icon"
                    className="size-11 shrink-0 rounded-xl"
                    aria-label="جست‌وجو"
                  >
                    <Search className="size-5" />
                  </Button>
                </form>

                <nav aria-label="منوی اصلی" className="flex flex-col">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`rounded-xl px-3 py-3 text-base font-semibold transition-colors hover:bg-secondary ${
                        pathname === link.href
                          ? "bg-primary/10 text-primary"
                          : "text-foreground"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}

                  <Link
                    href="/cart"
                    onClick={() => setIsMenuOpen(false)}
                    className={`mt-1 flex items-center gap-2 rounded-xl px-3 py-3 text-base font-semibold transition-colors hover:bg-secondary ${
                      pathname === "/cart"
                        ? "bg-primary/10 text-primary"
                        : "text-foreground"
                    }`}
                  >
                    <ShoppingBag className="size-5" />
                    سبد خرید
                  </Link>
                </nav>

                <div className="flex flex-col border-t border-border pt-4 [&_a]:w-full [&_a>button]:w-full">
                  {children}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
