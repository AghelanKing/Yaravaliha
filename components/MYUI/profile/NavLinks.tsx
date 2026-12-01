"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "خلاصه فعالیت‌ها", href: "/profile", forAdmin: false },
  { label: "سفارش‌های من", href: "/profile/order", forAdmin: false },
  { label: "پنل مدیریت", href: "/profile/admin", forAdmin: true },
];

function NavLinks({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();

  const links = navLinks.filter((link) =>
    isAdmin ? link.forAdmin : !link.forAdmin,
  );
  return (
    <nav className="mt-4 flex flex-col gap-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`rounded-lg px-4 py-3 text-sm font-medium transition hover:bg-secondary hover:text-primary border relative overflow-hidden! ${link.href === pathname ? "text-primary" : ""}`}
        >
          {link.label}
          {link.href === pathname && (
            <span className="absolute -right-3.5! top-0.5! w-6 h-[93%] rounded-md! bg-primary"></span>
          )}
        </Link>
      ))}
    </nav>
  );
}

export default NavLinks;
