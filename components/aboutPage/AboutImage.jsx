"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";
import Player from "../../public/images/about-player.png";

gsap.registerPlugin(useGSAP);

const AboutImage = () => {
  const photoRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      photoRef.current,
      { clipPath: "inset(100% 0% 0% 0%)", scale: 1.1 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
      },
    );
  });

  return (
    <div className="relative h-[38svh] w-full overflow-hidden rounded-3xl wide:absolute wide:left-0 wide:top-0 wide:h-full wide:w-[50%] wide:rounded-[2.5cqw]">
      <div ref={photoRef} className="absolute inset-0 bg-neutral-900">
        <Image
          src={Player}
          alt="Football player with the ball"
          fill
          sizes="(orientation: landscape) 47vw, 100vw"
          loading="eager"
          className="object-cover grayscale"
        />
      </div>
    </div>
  );
};

export default AboutImage;