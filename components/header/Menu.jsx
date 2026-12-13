"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import NavLink from "./NavLink";

gsap.registerPlugin(useGSAP);

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const closeMenu = () => setIsOpen(false);

  // page বদলালে menu বন্ধ হবে
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setIsOpen(false);
  }

  // page load fade in
  useGSAP(
    () => {
      gsap.fromTo(
        "[data-nav]",
        { opacity: 0, y: -10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.1,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "opacity,transform",
        },
      );
    },
    { scope: menuRef },
  );

  // mobile menu fade in
  useGSAP(
    () => {
      if (!isOpen) return;

      gsap.fromTo(
        "[data-mobile]",
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06 },
      );
    },
    { scope: menuRef, dependencies: [isOpen], revertOnUpdate: true },
  );

  return (
    <div ref={menuRef} className="contents">
      {/* desktop menu */}
      <div className="hidden items-center gap-8 wide:flex lg:gap-16 xl:gap-28">
        {navLinks.map((link) => (
          <div key={link.name} data-nav>
            <NavLink {...link} />
          </div>
        ))}
      </div>

      {/* Buy Now */}
      <div data-nav className="hidden wide:block">
        <Link
          href="/shop"
          className="block bg-[#eaff00] px-7 py-2.5 text-sm font-medium text-black transition-colors hover:bg-white"
        >
          Buy Now
        </Link>
      </div>

      {/* hamburger */}
      <div data-nav className="wide:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-col gap-1.5"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <span className="h-0.5 w-6 bg-[#eaff00]" />
          <span className="h-0.5 w-6 bg-[#eaff00]" />
          <span className="h-0.5 w-6 bg-[#eaff00]" />
        </button>
      </div>

      {/* mobile menu */}
      {isOpen && (
        <div className="flex w-full flex-col gap-5 pb-3 pt-6 wide:hidden">
          {navLinks.map((link) => (
            <div key={link.name} data-mobile>
              <NavLink {...link} onClick={closeMenu} />
            </div>
          ))}

          <div data-mobile>
            <Link
              href="/shop"
              onClick={closeMenu}
              className="text-sm transition-colors hover:text-[#eaff00]"
            >
              Buy Now
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
