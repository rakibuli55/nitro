"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const NotFoundSection = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          ".nf-digit",
          { opacity: 0, x: (i) => (i === 0 ? -120 : 120) },
          { opacity: 1, x: 0, duration: 0.9 },
        )
        // can drop
        .fromTo(
          ".nf-can",
          { opacity: 0, y: -200, rotate: -25 },
          { opacity: 1, y: 0, rotate: 8, duration: 1.2, ease: "bounce.out" },
          0.3,
        )
        .fromTo(
          ".nf-text",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12 },
          "-=0.5",
        );
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="flex min-h-svh w-full flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-10 text-center"
    >
      {/* 4 + can + 4 */}
      <div
        aria-hidden="true"
        className="flex items-center justify-center font-sakana text-[min(34vw,40svh,360px)] leading-none text-[#e1e600]"
      >
        <span className="nf-digit">4</span>
        <div className="nf-can relative mx-[0.08em] h-[1em] w-[0.385em]">
          <Image
            src="/images/green.png"
            alt=""
            fill
            loading="eager"
            sizes="20vw"
            className="object-contain"
          />
        </div>
        <span className="nf-digit">4</span>
      </div>

      <h1 className="nf-text mt-6 font-sakana !text-[clamp(26px,5vw,56px)] leading-tight text-white">
        OUT OF ENERGY!
      </h1>

      <p className="nf-text mt-3 max-w-md !text-sm leading-relaxed text-neutral-400 sm:!text-base">
        Sorry, the page you are looking for could not be found. It may have been
        moved or it does not exist yet.
      </p>

      {/* buttons */}
      <div className="nf-text mt-7 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="min-w-36 border border-[#e1e600] bg-[#e1e600] px-6 py-2.5 text-black transition-colors hover:border-white hover:bg-white"
        >
          Back Home
        </Link>
        <Link
          href="/shop"
          className="min-w-36 border border-white px-6 py-2.5 text-white transition-colors hover:bg-white hover:text-black"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
};

export default NotFoundSection;
