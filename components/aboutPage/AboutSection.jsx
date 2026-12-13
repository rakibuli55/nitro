import AboutCan from "./AboutCan";
import AboutImage from "./AboutImage";
import AboutLine from "./AboutLine";

const AboutSection = () => {
  return (
    <section className="flex min-h-svh w-full items-center justify-center overflow-hidden px-4 pt-24 pb-10 wide:px-[4.5vw] wide:pt-[calc(87px+2.5vw)] wide:pb-[3vw]">
      {/* container */}
      <div className="relative flex w-full max-w-xl flex-col items-center wide:block wide:h-[calc(100svh-87px-5.5vw)] wide:max-w-none wide:[container-type:size]">
        <AboutImage />
        <AboutCan />
        <AboutLine />
      </div>
    </section>
  );
};

export default AboutSection;
