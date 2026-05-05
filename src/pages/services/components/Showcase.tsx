import Button from "@components/ui/Button";
import ProjectCard from "@components/ui/ProjectCard";
import { Icon } from "@iconify/react";
import { web3Projects, androidProjects, webProjects } from "@data/showcase";
import { useEffect, useState } from "react";
import type { TProject } from "types/showcase";
import SectionReveal from "@components/motion/SectionReveal";

type TProjectType = "all" | "android" | "web" | "web3";

const Showcase = () => {
  const [projectsTypes, setProjectsTypes] = useState<TProjectType>("all");
  const [projects, setProjects] = useState<TProject[]>([]);

  useEffect(() => {
    setProjects([...webProjects, ...androidProjects, ...web3Projects]);
  }, []);

  const handleSetProject = (type: TProjectType) => {
    const allProjects = [...webProjects, ...androidProjects, ...web3Projects];
    const filteredProjects =
      type === "all"
        ? allProjects
        : type === "android"
          ? [...androidProjects]
          : type === "web"
            ? [...webProjects]
            : [...web3Projects];

    setProjects(filteredProjects);
  };

  return (
    <SectionReveal delay={0.2}>
      <div aria-label="showcase" className="flex flex-col mt-4 gap-8 pb-20">
        <div aria-label="head" className="gap-3 flex flex-col">
          <h2 className="text-white text-3xl sm:text-4xl font-black tracking-tight flex flex-row gap-3 items-center">
            <Icon icon="octicon:rocket-24" className="section-icon text-white" />
            Full Portfolio
          </h2>
          <p className="text-neutral-400 sm:text-lg max-w-2xl font-medium">
            Browse through my complete body of work across different domains and technologies.
          </p>
        </div>

        <div
          aria-label="buttons"
          className="flex flex-row flex-wrap items-center gap-3 mt-2 border-t border-neutral-800/50 pt-8"
        >
          <span className="text-neutral-500 text-xs font-black uppercase tracking-widest mr-2">Filter By:</span>
          <Button
            icon="tally-mark-4"
            isActive={projectsTypes == "all"}
            onClick={() => {
              setProjectsTypes("all");
              handleSetProject("all");
            }}
          >
            All Work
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

        <div aria-label="project-list" className="grid grid-cols-1 gap-8 mt-4">
          {projects.map((project, idx) => (
            <SectionReveal key={`${projectsTypes}-${idx}`} delay={0.05 * idx} direction="up">
              <ProjectCard {...project} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
};

export default Showcase;
