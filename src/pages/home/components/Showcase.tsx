import Button from "@components/ui/Button";
import ProjectCard from "@components/ui/ProjectCard";
import { Icon } from "@iconify/react";
import { homePageProjects } from "@data/showcase";
import { useNavigate } from "react-router-dom";
import SectionReveal from "@components/motion/SectionReveal";

const Showcase = () => {
  const navigate = useNavigate();

  return (
    <SectionReveal delay={0.4}>
      <div aria-label="showcase" className="flex flex-col mt-20 gap-8">
        <div aria-label="head" className="flex flex-col gap-3">
          <h2 className="text-white text-3xl sm:text-4xl font-black tracking-tight flex flex-row gap-3 items-center">
            <Icon icon="octicon:rocket-24" className="section-icon text-white" /> 
            Selected Showcase
          </h2>
          <p className="text-neutral-400 sm:text-lg max-w-2xl font-medium">
            A curated selection of my most impactful work, from high-performance web apps to seamless mobile experiences.
          </p>
        </div>
        
        <div
          aria-label="project-list"
          className="flex flex-col gap-8 relative"
        >
          {/* Vertical line connector */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/10 via-neutral-800 to-transparent -translate-x-1/2 hidden md:block z-[-1]"></div>
          
          {homePageProjects.map((project, idx) => (
            <SectionReveal key={idx} delay={0.1 * idx} direction={idx % 2 === 0 ? "left" : "right"}>
              <ProjectCard {...project} />
            </SectionReveal>
          ))}
          
          <div className="flex justify-center mt-4">
            <Button
              icon="arrow-top-right"
              iconPlace="after"
              isDecryptedText
              variant="accent"
              className="px-10 py-4 text-sm tracking-widest shadow-xl shadow-white/5"
              onClick={() => {
                navigate("/services");
              }}
            >
              EXPLORE ALL PROJECTS
            </Button>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
};

export default Showcase;
