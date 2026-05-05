import LogoLoop from "@components/motion/LogoLoop";
import CountUp from "@components/motion/CountUp";
import SectionReveal from "@components/motion/SectionReveal";
import Parallax from "@components/motion/Parallax";
import projectName1 from "@assets/images/projectNames/project-name-1.svg";
import projectName2 from "@assets/images/projectNames/project-name-2.svg";
import projectName3 from "@assets/images/projectNames/project-name-3.svg";
import projectName4 from "@assets/images/projectNames/project-name-4.svg";
import projectName5 from "@assets/images/projectNames/project-name-5.svg";
import projectName6 from "@assets/images/projectNames/project-name-6.svg";

import statsData from "@data/stats.json";

function Stats() {
  const projectLogos = [
    { src: projectName1, alt: "gigaSync", href: "https://github.com/LinuxKunaL/gigasync-messaging-app" },
    { src: projectName2, alt: "gigaBot", href: "https://github.com/LinuxKunaL/GigaCortex-ai-chat-app" },
    { src: projectName3, alt: "gigalate", href: "https://github.com/LinuxKunaL/gigalate-crypto-wallet" },
    { src: projectName4, alt: "gigaTrade", href: "https://github.com/LinuxKunaL/gigatrade-NFTs-Marketplace" },
    { src: projectName5, alt: "teeHaven", href: "https://github.com/LinuxKunaL/eCommerce-TeeHaven-MERN" },
    { src: projectName6, alt: "gigaVenue", href: "https://github.com/LinuxKunaL/GigaVenue" },
  ];

  return (
    <div aria-label="project logo,stats" className="gap-10 flex flex-col mt-16">
      <Parallax offset={20}>
        <SectionReveal delay={0.2}>
          <LogoLoop
            logos={projectLogos}
            speed={40}
            direction="left"
            logoHeight={32}
            gap={40}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="transparent"
            ariaLabel="Recent Projects"
          />
        </SectionReveal>
      </Parallax>

      <SectionReveal delay={0.3} direction="up">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Parallax offset={10}>
            <div className="stat-card group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="text-5xl text-white font-black tracking-tighter block mb-1">
                <CountUp
                  from={0}
                  to={Number(statsData.clients)}
                  duration={2}
                  className="text-white"
                />+
              </span>
              <p className="text-neutral-400 text-sm font-bold uppercase tracking-widest">Happy Clients</p>
            </div>
          </Parallax>

          <Parallax offset={-10}>
            <div className="stat-card group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="text-5xl text-white font-black tracking-tighter block mb-1">
                <CountUp
                  from={0}
                  to={Number(statsData.experience)}
                  duration={2}
                  className="text-white"
                />Y+
              </span>
              <p className="text-neutral-400 text-sm font-bold uppercase tracking-widest">Experience</p>
            </div>
          </Parallax>

          <Parallax offset={20}>
            <div className="stat-card group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="text-5xl text-white font-black tracking-tighter block mb-1">
                <CountUp
                  from={0}
                  to={Number(statsData.completedTasks)}
                  duration={2}
                  className="text-white"
                />+
              </span>
              <p className="text-neutral-400 text-sm font-bold uppercase tracking-widest">Projects done</p>
            </div>
          </Parallax>
        </div>
      </SectionReveal>
    </div>
  );
}

export default Stats;
