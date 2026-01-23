import LogoLoop from "@components/motion/LogoLoop";
import CountUp from "@components/motion/CountUp";
import projectName1 from "@assets/images/projectNames/project-name-1.svg";
import projectName2 from "@assets/images/projectNames/project-name-2.svg";
import projectName3 from "@assets/images/projectNames/project-name-3.svg";
import projectName4 from "@assets/images/projectNames/project-name-4.svg";
import projectName5 from "@assets/images/projectNames/project-name-5.svg";
import projectName6 from "@assets/images/projectNames/project-name-6.svg";

import statsData from "@data/stats.json";

function Stats() {
  const projectLogos = [
    {
      src: projectName1,
      alt: "gigaSync",
      href: "https://github.com/LinuxKunaL/gigasync-messaging-app",
    },
    {
      src: projectName2,
      alt: "gigaBot",
      href: "https://github.com/LinuxKunaL/GigaCortex-ai-chat-app",
    },
    {
      src: projectName3,
      alt: "gigalate",
      href: "https://github.com/LinuxKunaL/gigalate-crypto-wallet",
    },
    {
      src: projectName4,
      alt: "gigaTrade",
      href: "https://github.com/LinuxKunaL/gigatrade-NFTs-Marketplace",
    },
    {
      src: projectName5,
      alt: "teeHaven",
      href: "https://github.com/LinuxKunaL/eCommerce-TeeHaven-MERN",
    },
    {
      src: projectName6,
      alt: "gigaVenue",
      href: "https://github.com/LinuxKunaL/GigaVenue",
    },
  ];

  return (
    <div aria-label="project logo,stats" className="gap-4 flex flex-col">
      <LogoLoop
        logos={projectLogos}
        speed={50}
        direction="left"
        logoHeight={34}
        gap={30}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutColor="#050505"
        ariaLabel="Technology partners"
      />
      <div className="border-t border-b border-dashed border-neutral-700 p-5 flex gap-10 justify-around flex-row">
        <div className="text-center flex flex-col gap-4">
          <span className="text-3xl text-neutral-50 font-semibold">
            <CountUp
              from={25}
              to={Number(statsData.clients)}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text"
            />+
          </span>
          <p className="text-neutral-300 text-sm">Happy Clients</p>
        </div>
        <div className="text-center flex flex-col gap-4">
          <span className="text-3xl text-neutral-50 font-semibold">
            <CountUp
              from={9}
              to={Number(statsData.experience)}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text"
            />Y+
          </span>
          <p className="text-neutral-300 text-sm">Years of Experience</p>
        </div>
        <div className="text-center flex flex-col gap-4">
          <span className="text-3xl text-neutral-50 font-semibold">
            <CountUp
              from={37}
              to={Number(statsData.completedTasks)}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text"
            />+
          </span>
          <p className="text-neutral-300 text-sm">Completed Tasks</p>
        </div>
      </div>
    </div>
  );
}
export default Stats;
