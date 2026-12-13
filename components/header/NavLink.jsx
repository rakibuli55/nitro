"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ name, href, onClick }) {
  const pathname = usePathname();

  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`relative text-sm transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-[#eaff00] after:transition-transform after:duration-300 hover:text-[#eaff00] ${
        isActive
          ? "text-[#eaff00] after:scale-x-100"
          : "after:scale-x-0 hover:after:scale-x-100"
      }`}
    >
      {name}
    </Link>
  );
}
