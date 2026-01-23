import LogoLoop, { type LogoItem } from "@components/motion/LogoLoop";
import { Icon } from "@iconify/react";
import type { JSX } from "react";

const ServiceLoop = () => {
  const ServiceItem = ({ label }: { label: string }): JSX.Element => (
    <div className="text-neutral-300 text-base flex flex-row gap-2 items-center">
      <Icon icon="rivet-icons:check-circle-breakout" />
      <p className="font-semibold">{label}</p>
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
    <div aria-label="head" className="flex flex-col gap-5">
      <p className="text-neutral-300 text-center font-normal">
        Benefits in Services{" "}
      </p>
      <LogoLoop
        className="bg-neutral-900 border-t border-neutral-800 p-2"
        logos={servicesText}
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
  );
};

export default ServiceLoop;
