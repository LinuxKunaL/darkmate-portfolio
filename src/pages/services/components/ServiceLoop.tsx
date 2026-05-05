import LogoLoop, { type LogoItem } from "@components/motion/LogoLoop";
import { Icon } from "@iconify/react";
import type { JSX } from "react";
import SectionReveal from "@components/motion/SectionReveal";
import Badge from "@components/ui/Badge";

const ServiceLoop = () => {
  const ServiceItem = ({ label }: { label: string }): JSX.Element => (
    <div className="text-white text-base flex flex-row gap-3 items-center bg-neutral-900/50 backdrop-blur-sm border border-neutral-800/50 px-6 py-3 rounded-full hover:border-white/20 transition-all duration-300 group">
      <Icon icon="rivet-icons:check-circle-breakout" className="text-white group-hover:scale-110 transition-transform" fontSize={22} />
      <p className="font-bold tracking-tight uppercase text-sm">{label}</p>
    </div>
  );

  const servicesText: LogoItem[] = [
    { node: <ServiceItem label="Speed Delivery" /> },
    { node: <ServiceItem label="Exceptional Quality" /> },
    { node: <ServiceItem label="Responsive Design" /> },
    { node: <ServiceItem label="Always in Sync" /> },
    { node: <ServiceItem label="Strategic Planning" /> },
    { node: <ServiceItem label="Continuous Improvement" /> },
    { node: <ServiceItem label="Freelance Partnership" /> },
  ];

  return (
    <SectionReveal delay={0.1}>
      <div aria-label="head" className="flex flex-col gap-8 items-center py-10">
        <div className="flex flex-col items-center gap-2">
          <Badge variant="accent" className="uppercase tracking-[0.2em] font-black py-1 px-4">Our Standard</Badge>
          <h1 className="text-white text-3xl md:text-5xl font-black tracking-tighter text-center">
            Elevating Service Delivery
          </h1>
        </div>
        
        <div className="w-full relative">
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-transparent to-neutral-950 z-10 pointer-events-none"></div>
          <LogoLoop
            className="p-4"
            logos={servicesText}
            speed={30}
            direction="left"
            logoHeight={48}
            gap={20}
            hoverSpeed={0}
            fadeOut
            fadeOutColor="transparent"
            ariaLabel="Service Benefits"
          />
        </div>
        
        <div className="gradient-divider w-full max-w-xl"></div>
      </div>
    </SectionReveal>
  );
};

export default ServiceLoop;
