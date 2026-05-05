import { Icon } from "@iconify/react";
import stacks from "@data/stacks.json";
import SectionReveal from "@components/motion/SectionReveal";

const MyStacks = () => {
  return (
    <SectionReveal delay={0.6}>
      <div aria-label="my stacks" className="mt-20 mb-20">
        <div aria-label="head" className="gap-3 flex flex-col mb-10">
          <h2 className="text-white text-3xl sm:text-4xl font-black tracking-tight flex flex-row gap-3 items-center">
            <Icon icon="material-symbols:stacks" className="section-icon text-white" />
            Tech Stacks
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl font-medium">
            Continuously evolving my toolkit with cutting-edge technologies to deliver exceptional digital experiences.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {stacks.map((item, idx) => (
            <SectionReveal key={idx} delay={0.05 * idx} direction="up" className="h-full">
              <div
                onClick={() => window.open(item.link)}
                className="flex group flex-row justify-between items-center bg-neutral-900/40 p-4 rounded-2xl border border-neutral-800/60 hover:bg-neutral-850/80 transition-all duration-500 cursor-pointer stack-card h-full backdrop-blur-sm"
              >
                <div className="flex gap-4 items-center">
                  <div className="size-14 p-2.5 bg-neutral-950/60 rounded-xl border border-neutral-800 flex justify-center items-center group-hover:border-white/20 transition-colors duration-500 shadow-inner">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="size-full object-contain transition-all duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-neutral-50 text-lg font-bold group-hover:text-white transition-colors">
                      {item.title}
                    </span>
                    <p className="text-white/50 text-xs font-bold uppercase tracking-widest">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="p-2 rounded-full bg-neutral-950/40 border border-neutral-800 group-hover:border-white/30 group-hover:bg-white/5 transition-all duration-500">
                  <Icon
                    icon="material-symbols:arrow-right-alt"
                    className="text-neutral-500 text-2xl group-hover:-rotate-45 group-hover:text-white transition-all duration-500"
                  />
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
};
export default MyStacks;
