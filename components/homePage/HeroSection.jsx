"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import HeroBottom from "./HeroBottom";

const Can3D = dynamic(() => import("./Can3D"), { ssr: false });

gsap.registerPlugin(useGSAP);

// flavour lists
const flavours = [
  {
    title: "NITRO",
    name: "Lime",
    model: "/models/nitro-lime.glb",
    color: "#e1e600",
    dark: "#a8ac00",
    text: "Zero sugar, full charge. A sharp citrus kick for long days and late nights.",
  },
  {
    title: "NITRO",
    name: "Ice Blue",
    model: "/models/nitro-cyan.glb",
    color: "#19c8ff",
    dark: "#0067b8",
    text: "A cool rush with an icy finish. Crisp and fresh to keep you calm and sharp.",
  },
  {
    title: "NITRO",
    name: "Deep Blue",
    model: "/models/nitro-blue.glb",
    color: "#4a4aff",
    dark: "#1c1c9e",
    text: "Deep blue energy for late nights. A smooth berry blend with a bold edge.",
  },
  {
    title: "NITRO",
    name: "Gold",
    model: "/models/nitro-gold.glb",
    color: "#ffb000",
    dark: "#b86a00",
    text: "Golden power to keep you moving. A rich tropical taste with a bright finish.",
  },
  {
    title: "NITRO",
    name: "Red",
    model: "/models/nitro-red.glb",
    color: "#e52d32",
    dark: "#8f0f14",
    text: "A bold red kick with extra punch. Juicy, intense and full of attitude.",
  },
];

// seperate all models
const models = flavours.map((f) => f.model);

// arrow class
const arrowClass =
  "absolute top-1/2 z-30 flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/40 text-white transition-all duration-300 hover:bg-white hover:text-black lg:opacity-0 lg:group-hover:opacity-90 lg:focus-visible:opacity-100 cursor-pointer";

const HeroSection = () => {
  const container = useRef(null);
  const spinRef = useRef(null);
  const busy = useRef(false);
  const [index, setIndex] = useState(0);
  const flavour = flavours[index];

  // page load animation
  const { contextSafe } = useGSAP(
    () => {
      const isMobile = window.matchMedia(
        "(max-width: 767px), (orientation: portrait)",
      ).matches;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-letter",
        { y: 120, opacity: 0, rotateX: -90, transformPerspective: 800 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power4.out",
        },
      ).fromTo(
        ".hero-can",
        {
          opacity: 0,
          y: isMobile ? 350 : 80,
          scale: 0.85,
          rotate: isMobile ? 0 : -6,
        },
        { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 1.4 },
        0.45,
      );
    },
    { scope: container },
  );

  // arrow click animation
  const changeSlide = contextSafe((direction) => {
    if (busy.current) return;
    busy.current = true;

    const next = (index + direction + flavours.length) % flavours.length;
    const tl = gsap.timeline({ onComplete: () => (busy.current = false) });

    tl.to(".hero-letter", {
      y: -80,
      opacity: 0,
      duration: 0.35,
      stagger: 0.04,
      ease: "power2.in",
    }).to(".bottom-text", { y: -15, opacity: 0, duration: 0.3 }, 0);

    if (spinRef.current) {
      tl.to(
        spinRef.current.rotation,
        {
          y: `+=${direction * Math.PI * 2}`,
          duration: 1.2,
          ease: "power3.inOut",
        },
        0,
      );
    }

    // can and text change
    tl.call(() => setIndex(next), null, 0.6)
      .fromTo(
        ".hero-letter",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: "power3.out",
          immediateRender: false,
        },
        0.65,
      )
      .fromTo(
        ".bottom-text",
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, immediateRender: false },
        0.7,
      );
  });

  return (
    <section
      ref={container}
      className="group relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden pt-24 pb-8 wide:pt-0 wide:pb-0"
    >
      <div className="relative flex h-[min(110vw,62svh)] w-full items-center justify-center wide:h-auto">
        {/* title */}
        <h1
          aria-label={flavour.title}
          className="w-full whitespace-nowrap text-center font-sakana text-[28.5vw] leading-none wide:pt-15"
        >
          {flavour.title.split("").map((letter, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="hero-letter -mx-[0.15em] inline-block px-[0.15em]"
              style={{
                transformOrigin: "center bottom",
                backgroundImage: `linear-gradient(180deg, ${flavour.color} 40%, ${flavour.dark})`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {letter}
            </span>
          ))}
        </h1>

        {/* 3D can */}
        <div className="absolute left-1/2 top-1/2 z-10 h-[min(105vw,60svh)] w-[60vw] -translate-x-1/2 -translate-y-1/2 wide:top-[calc(60px+10.9vw)] wide:h-[21vw] wide:w-[47vw]">
          <div className="hero-can h-full w-full">
            <Can3D url={flavour.model} preload={models} spinRef={spinRef} />
          </div>
        </div>

        {/* arrows */}
        <button
          type="button"
          onClick={() => changeSlide(-1)}
          aria-label="Previous flavour"
          className={`${arrowClass} left-3 md:left-6`}
        >
          <FaChevronLeft />
        </button>
        <button
          type="button"
          onClick={() => changeSlide(1)}
          aria-label="Next flavour"
          className={`${arrowClass} right-3 md:right-6`}
        >
          <FaChevronRight />
        </button>
      </div>

      <HeroBottom text={flavour.text} />
    </section>
  );
};

export default HeroSection;
