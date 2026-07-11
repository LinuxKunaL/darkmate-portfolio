import gigabot from "@assets/images/projects/gigabot.webp";
import gigavenue from "@assets/images/projects/gigavenue.webp";

import finteen from "@assets/images/projects/finteen.webp";
import gigalate from "@assets/images/projects/gigalate.webp";
import gigasync from "@assets/images/projects/gigasync.webp";
import gigatrade from "@assets/images/projects/gigatrade.webp";

import type { TProject } from "types/showcase";

const androidProjects: TProject[] = [
  {
    title: "GigaBot",
    image: gigabot,
    link: "https://github.com/LinuxKunaL/GigaCortex-ai-chat-app",
    liveLink: "",
    description:
      "AI app with real-time chat, authentication, credits, and multiple model integrations.",
    tags: ["React Native", "Ollama", "Soket.io"],
  },
  {
    title: "GigaVenue",
    image: gigavenue,
    link: "https://github.com/LinuxKunaL",
    liveLink: "",
    description:
      "React Native wedding venue booking app featuring a full management dashboard.",
    tags: ["MERN Stack", "Tailwind Css", "Dashboard"],
  },
];

const web3Projects: TProject[] = [
  {
    title: "Gigalate",
    image: gigalate,
    link: "https://github.com/LinuxKunaL/gigalate-crypto-wallet",
    liveLink: "",
    description:
      "Browser crypto wallet smooth DeFi usage, built with React, web3, ethers.",
    tags: ["React js", "web3.js", "ethers.js"],
  },
  {
    title: "GigaTrade",
    image: gigatrade,
    link: "https://github.com/LinuxKunaL/gigatrade-NFTs-Marketplace",
    liveLink: "",
    description:
      "GigaTrade enables users to buy, sell, and trade NFTs on blockchain.",
    tags: ["MERN Stack", "Solidity", "Web3"],
  },
];

const webProjects: TProject[] = [
  {
    title: "FinTeen",
    image: finteen,
    link: "https://www.fin-teen.com",
    liveLink: "https://www.fin-teen.com",
    description:
      "Empowering enthusiasts with an immersive online LMS for schools.",
    tags: ["MERN Stack", "Tailwind Css", "LMS"],
  },
  {
    title: "GigaSync",
    image: gigasync,
    link: "https://github.com/LinuxKunaL/gigasync-messaging-app",
    liveLink: "",
    description:
      "WhatsApp-inspired messaging app featuring calls, video calling, authentication, and Google login.",
    tags: ["MERN Stack", "WebRTC", "Soket.io"],
  },
  ...web3Projects,
];

const homePageProjects: TProject[] = [
  webProjects[0],
  androidProjects[0],
  web3Projects[1],
  webProjects[1],
];

export { homePageProjects, androidProjects, web3Projects, webProjects };
