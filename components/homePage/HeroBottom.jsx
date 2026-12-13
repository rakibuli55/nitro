"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { useRef } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

gsap.registerPlugin(useGSAP);

const socials = [
  { name: "Facebook", href: "#", Icon: FaFacebookF },
  { name: "Instagram", href: "#", Icon: FaInstagram },
  { name: "X", href: "#", Icon: FaXTwitter },
  { name: "LinkedIn", href: "#", Icon: FaLinkedinIn },
];

const HeroBottom = ({ text }) => {
  const bottomRef = useRef(null);

  useGSAP(
    () => {
      gsap
        .timeline({ delay: 1.1, defaults: { ease: "power3.out" } })
        .fromTo(
          ".bottom-text",
          { opacity: 0, y: 40, filter: "blur(10px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1 },
        )
        .fromTo(
          ".bottom-btn",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15 },
          "<0.2",
        )
        .fromTo(
          ".bottom-social",
          { opacity: 0, scale: 0, rotate: -120 },
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "<0.2",
        );
    },
    { scope: bottomRef },
  );

  return (
    <div
      ref={bottomRef}
      className="relative z-20 mt-6 w-full px-[4.5vw] wide:absolute wide:bottom-10 wide:left-0 wide:mt-0"
    >
      <div className="grid grid-cols-1 items-center gap-6 text-center wide:grid-cols-3 wide:text-left">
        <p className="bottom-text mx-auto max-w-md !text-sm uppercase leading-relaxed text-white wide:mx-0">
          {text}
        </p>

        <div className="flex justify-center gap-5">
          <div className="bottom-btn">
            <Link
              href="#"
              className="block min-w-36 border border-white bg-white px-6 py-2.5 text-center text-black transition-colors hover:border-[#e1e600] hover:bg-[#e1e600]"
            >
              Buy Now
            </Link>
          </div>
          <div className="bottom-btn">
            <Link
              href="#"
              className="block min-w-36 border border-white px-6 py-2.5 text-center text-white transition-colors hover:bg-white hover:text-black"
            >
              More info
            </Link>
          </div>
        </div>

        <ul className="flex justify-center gap-5 wide:justify-end">
          {socials.map(({ name, href, Icon }) => (
            <li key={name} className="bottom-social">
              <a
                href={href}
                aria-label={name}
                className="flex size-10 items-center justify-center rounded-full border border-[#e1e600] text-[#e1e600] transition-colors hover:bg-[#e1e600] hover:text-black"
              >
                <Icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HeroBottom;
