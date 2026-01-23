import Button from "@components/ui/Button";
import ProjectCard from "@components/ui/ProjectCard";
import { Icon } from "@iconify/react";
import { web3Projects, androidProjects, webProjects } from "@data/showcase";
import { useEffect, useState } from "react";
import type { TProject } from "types/showcase";

type TProjectType = "all" | "android" | "web" | "web3";

const Showcase = () => {
  const [projectsTypes, setProjectsTypes] = useState<TProjectType>("all");
  const [projects, setProjects] = useState<TProject[]>([]);

  useEffect(() => {
    setProjects([...webProjects, ...androidProjects, ...web3Projects]);
  }, []);

  const handleSetProject = (type: TProjectType) => {
    const projects =
      type == "all"
        ? [...webProjects, ...androidProjects, ...web3Projects]
        : type == "android"
          ? [...androidProjects]
          : type == "web"
            ? [...webProjects]
            : [...web3Projects];

    setProjects(projects);
  };

  return (
    <div aria-label="showcase" className="flex flex-col mt-14 gap-2">
      <div aria-label="head" className="gap-2 flex flex-col">
        <h2 className="text-neutral-25 text-xl sm:text-2xl font-bold flex flex-row gap-2 items-center">
          <Icon icon="octicon:rocket-24" /> Creative Design Showcase
        </h2>
        <p className="text-neutral-300 sm:text-lg">
          Explore a collection of my most innovative and visually stunning
          design works.
        </p>
      </div>
      <div
        aria-label="buttons"
        className="flex flex-row flex-wrap pt-7 gap-3 mt-2 text-nowrap border-t border-neutral-700 border-dashed"
      >
        <Button
          icon="tally-mark-4"
          isActive={projectsTypes == "all"}
          onClick={() => {
            setProjectsTypes("all");
            handleSetProject("all");
          }}
        >
          All Project
        </Button>
        <Button
          icon="android"
          isActive={projectsTypes == "android"}
          onClick={() => {
            setProjectsTypes("android");
            handleSetProject("android");
          }}
        >
          Android
        </Button>
        <Button
          icon="web"
          isActive={projectsTypes == "web"}
          onClick={() => {
            setProjectsTypes("web");
            handleSetProject("web");
          }}
        >
          Web
        </Button>
        <Button
          icon="ethereum"
          isActive={projectsTypes == "web3"}
          onClick={() => {
            setProjectsTypes("web3");
            handleSetProject("web3");
          }}
        >
          Web3
        </Button>
      </div>
      <div aria-label="project-list" className=" flex  mt-6 gap-5 flex-col">
        {projects.map((project) => (
          <ProjectCard {...project} />
        ))}
      </div>
    </div>
  );
};

export default Showcase;
