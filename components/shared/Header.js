"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Logo from "../../public/logo/logo.svg";
import Menu from "../header/Menu";


gsap.registerPlugin(useGSAP);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // logo fade in
  useGSAP(
    () => {
      gsap.fromTo(
        ".header-logo",
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      );
    },
    { scope: headerRef },
  );

  return (
    <header
      ref={headerRef}
      className={`fixed left-0 z-100 w-full px-5 py-2.5 text-white transition-[top,background-color] duration-300 wide:px-[4.5vw] has-[[aria-expanded=true]]:top-0 has-[[aria-expanded=true]]:bg-black/70 has-[[aria-expanded=true]]:backdrop-blur-md ${
        scrolled
          ? "top-0 bg-black/70 backdrop-blur-md"
          : "top-7.5 bg-transparent"
      }`}
    >
      <nav className="flex flex-wrap items-center justify-between">
        <div className="header-logo">
          <Link href="/" className="relative block h-9.25 w-18">
            <Image src={Logo} alt="Nitro" fill className="object-contain" />
          </Link>
        </div>

        <Menu />
      </nav>
    </header>
  );
}
