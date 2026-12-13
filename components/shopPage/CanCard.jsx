import Image from "next/image";

const CanCard = ({ name, price, image, width, lift, featured }) => {
  const orderClass = featured ? "order-first col-span-2 wide:order-none" : "";
  const sizeClass = featured ? "w-[46%] sm:w-[32%]" : "w-[62%] sm:w-[48%]";
  const glowClass = featured
    ? "shadow-[0_6px_30px_8px_rgba(225,230,0,0.35)]"
    : "";

  return (
    <li
      className={`group flex flex-col items-center text-center ${lift} ${orderClass}`}
    >
      {/* can */}
      <div className={`${sizeClass} ${width}`}>
        <div className="shop-can relative">
          {/* image  */}
          <div className="relative z-10 aspect-[10/26] w-full transition-transform duration-300 group-hover:-translate-y-3">
            <Image
              src={image}
              alt={`${name} can`}
              fill
              loading="eager"
              sizes="(orientation: landscape) 14vw, 40vw"
              className="object-contain object-bottom"
            />
          </div>

          {/* circle shadow*/}
          <div
            aria-hidden="true"
            className={`absolute -bottom-[3%] left-[-8%] h-[6%] w-[116%] rounded-[50%] bg-white/25 blur-[2px] ${glowClass}`}
          />
        </div>
      </div>

      {/* info */}
      <div className="shop-info mt-6 wide:mt-[2cqw]">
        <h2 className="font-sakana !text-[18px] leading-tight text-white wide:!text-[max(12px,1.4cqw)]">
          {name}
        </h2>
        <p className="!text-[13px] text-neutral-400 wide:!text-[max(10px,0.9cqw)]">
          High intensity
        </p>
        <p className="mt-1 !text-[18px] font-bold text-white wide:!text-[max(12px,1.3cqw)]">
          {price} $
        </p>
      </div>
    </li>
  );
};

export default CanCard;
