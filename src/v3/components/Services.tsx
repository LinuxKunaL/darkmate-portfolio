import { Icon } from "@iconify/react";
import SectionPanel from "./SectionPanel";
import { webProjects, androidProjects, web3Projects } from "@data/showcase";

const services = [
  {
    icon: "mdi:web",
    title: "Web Development",
    projects: webProjects.length,
    description:
      "Full-stack web apps with the MERN stack — from LMS platforms to real-time messaging with WebRTC and sockets.",
  },
  {
    icon: "mdi:android",
    title: "Android Apps",
    projects: androidProjects.length,
    description:
      "Cross-platform mobile apps built with React Native — AI chat, booking systems and management dashboards.",
  },
  {
    icon: "mdi:ethereum",
    title: "Web3 & Blockchain",
    projects: web3Projects.length,
    description:
      "Crypto wallets, NFT marketplaces and DeFi tooling using Solidity, web3.js and ethers.js.",
  },
  {
    icon: "mdi:server-outline",
    title: "Backend & APIs",
    projects: webProjects.length + androidProjects.length,
    description:
      "Node.js REST APIs, real-time Socket.io services, authentication flows and MongoDB data modelling.",
  },
];

export default function Services() {
  return (
    <SectionPanel
      id="services"
      badge="My Services"
      badgeIcon="mdi:bell-outline"
      title="What Services I Provide?"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {services.map(({ icon, title, projects, description }) => (
          <div
            key={title}
            className="group flex flex-col gap-5 rounded-xl border border-black/8 bg-[#f7f7f6] p-7 transition-colors duration-300 hover:border-black/25 dark:border-white/8 dark:bg-[#101011] dark:hover:border-white/20"
          >
            <div className="flex items-center gap-4">
              <Icon icon={icon} fontSize={40} className="text-neutral-900 dark:text-white" />
              <div className="flex flex-col">
                <span className="text-xs text-neutral-400">{projects} Projects</span>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
                  {title}
                </h3>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-neutral-400">{description}</p>

            <a
              href="#works"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("works")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-auto w-fit text-xs font-bold uppercase tracking-widest text-neutral-900 underline underline-offset-4 transition-opacity duration-300 hover:opacity-60 dark:text-white"
            >
              See Work
            </a>
          </div>
        ))}
      </div>
    </SectionPanel>
  );
}
