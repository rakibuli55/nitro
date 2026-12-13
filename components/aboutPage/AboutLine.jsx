"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const lines = ["SINCE", "2002", "PROD", "UCING"];

const AboutLine = () => {
  const titleRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".about-line",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          delay: 0.6,
          stagger: 0.12,
          ease: "power4.out",
        },
      );
    },
    { scope: titleRef },
  );

  return (
    <h1
      ref={titleRef}
      aria-label="Since 2002 producing"
      className="relative z-20 mt-6 text-center font-sakana !text-[min(21vw,9svh)] leading-[0.95] text-[#e1e600] wide:absolute wide:right-0 wide:top-[9%] wide:mt-0 wide:translate-x-[0.1em] wide:text-left wide:!text-[min(9.6cqw,22cqh)]"
    >
      {lines.map((line) => (
        <span
          key={line}
          aria-hidden="true"
          className="block overflow-hidden px-[0.1em]"
        >
          <span className="about-line block">{line}</span>
        </span>
      ))}
    </h1>
  );
};

export default AboutLine;
