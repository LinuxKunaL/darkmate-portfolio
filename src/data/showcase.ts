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
    link: "s",
    description:
      "Empowering fitness enthusiasts with an immersive online experience.",
    tags: ["MERN Stack", "Tailwind Css", "Soket.io"],
  },
  {
    title: "GigaVenue",
    image: gigavenue,
    link: "s",
    description:
      "Empowering fitness enthusiasts with an immersive online experience.",
    tags: ["MERN Stack", "Tailwind Css", "Soket.io"],
  },
];

const web3Projects: TProject[] = [
  {
    title: "Gigalate",
    image: gigalate,
    link: "s",
    description:
      "Empowering fitness enthusiasts with an immersive online experience.",
    tags: ["MERN Stack", "Tailwind Css", "Soket.io"],
  },
  {
    title: "GigaTrade",
    image: gigatrade,
    link: "s",
    description:
      "Empowering fitness enthusiasts with an immersive online experience.",
    tags: ["MERN Stack", "Tailwind Css", "Soket.io"],
  },
];

const webProjects: TProject[] = [
  {
    title: "FinTeen",
    image: finteen,
    link: "s",
    description:
      "Empowering fitness enthusiasts with an immersive online experience.",
    tags: ["MERN Stack", "Tailwind Css", "Soket.io"],
  },
  {
    title: "GigaSync",
    image: gigasync,
    link: "s",
    description:
      "Empowering fitness enthusiasts with an immersive online experience.",
    tags: ["MERN Stack", "Tailwind Css", "Soket.io"],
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
