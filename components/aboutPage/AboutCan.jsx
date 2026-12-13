"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";
import Can from "../../public/images/can.png";

gsap.registerPlugin(useGSAP);

const AboutCan = () => {
  const canRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      canRef.current,
      { opacity: 0, x: 120 },
      { opacity: 1, x: 0, duration: 1.2, delay: 0.35, ease: "power3.out" },
    );
  });

  return (
    <div className="pointer-events-none relative z-10 -mt-[22%] aspect-[900/335] w-[108%] max-w-[100vw] wide:absolute wide:left-[8%] wide:top-[18%] wide:mt-0 wide:aspect-auto wide:h-[60%] wide:w-[84%]">
      <div ref={canRef} className="relative h-full w-full">
        <Image
          src={Can}
          alt="Nitro energy drink can"
          fill
          sizes="(orientation: landscape) 79vw, 100vw"
          loading="eager"
          className="object-contain drop-shadow-2xl"
        />
      </div>
    </div>
  );
};

export default AboutCan;
