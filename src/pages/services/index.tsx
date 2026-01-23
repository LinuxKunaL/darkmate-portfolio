import LogoLoop, { type LogoItem } from "@components/motion/LogoLoop";
import { Icon } from "@iconify/react";
import Showcase from "./components/Showcase";

const index = () => {
  const projectLogos: LogoItem[] = [
    {
      node: (
        <div className="text-neutral-300 text-base flex flex-row gap-2 items-center">
          <Icon icon="rivet-icons:check-circle-breakout" />
          <p className="font-semibold">Speed Delivery</p>
        </div>
      ),
    },
  ];
  return (
    <div className="flex flex-col items-center justify-center md:border border-t-0 border-b-0 md:border-neutral-650 ">
      <div className="flex flex-col justify-center ap-25 w-full sm:w-[80%] sm:max-w-187.5 h-min p-5 md:py-20 relative overflow-visible flex-none gap-8">
        <div aria-label="head" className="flex flex-col gap-5">
          <p className="text-neutral-300 text-center font-normal">
            Benefits in Services{" "}
          </p>
          <LogoLoop
            className="bg-neutral-900 border-t border-neutral-800 p-2"
            logos={projectLogos}
            speed={50}
            direction="left"
            logoHeight={34}
            gap={30}
            hoverSpeed={0}
            fadeOut
            fadeOutColor="#050505"
            ariaLabel="Technology partners"
          />
        </div>
        <Showcase />
      </div>
    </div>
  );
};

export default index;
