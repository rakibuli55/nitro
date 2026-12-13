"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import CanCard from "./CanCard";

gsap.registerPlugin(useGSAP);

const products = [
  {
    name: "NITRO ENG",
    price: "10.58",
    image: "/images/gold.png",
    width: "wide:w-[9cqw]",
    lift: "wide:mb-[2cqw]",
  },
  {
    name: "NITRO RED",
    price: "11.00",
    image: "/images/red.png",
    width: "wide:w-[10.4cqw]",
    lift: "wide:mb-[2cqw]",
  },
  {
    name: "NITRO GREEN",
    price: "12.00",
    image: "/images/green.png",
    width: "wide:w-[13.6cqw]",
    lift: "wide:mb-0",
    featured: true,
  },
  {
    name: "NITRO SKY",
    price: "11.00",
    image: "/images/sky.png",
    width: "wide:w-[10.4cqw]",
    lift: "wide:mb-[2cqw]",
  },
  {
    name: "NITRO BLUE",
    price: "10.58",
    image: "/images/blue.png",
    width: "wide:w-[9cqw]",
    lift: "wide:mb-[2cqw]",
  },
];

const ShopSection = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          ".shop-can",
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: { each: 0.12, from: "center" },
          },
        )
        .fromTo(
          ".shop-info",
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: { each: 0.08, from: "center" },
          },
          "-=0.8",
        );
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="flex min-h-svh w-full items-center justify-center overflow-hidden px-4 pt-28 pb-12 wide:px-[4.5vw] wide:pt-[100px] wide:pb-6"
    >
      <h1 className="sr-only">Shop Nitro energy drinks</h1>

      {/* can row */}
      <div className="w-full wide:@container wide:max-w-[calc((100svh-130px)/0.43)]">
        <ul className="mx-auto grid max-w-2xl grid-cols-2 items-end gap-x-4 gap-y-12 wide:flex wide:max-w-none wide:justify-between wide:gap-0">
          {products.map((product) => (
            <CanCard key={product.name} {...product} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ShopSection;
