import Button from "@components/ui/Button";
import ProjectCard from "@components/ui/ProjectCard";
import { Icon } from "@iconify/react";
import { homePageProjects } from "@data/showcase";
import { useNavigate } from "react-router-dom";

const Showcase = () => {
  const navigate = useNavigate();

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
        aria-label="project-list"
        className="border-t flex border-neutral-700 border-dashed mt-6 gap-5 flex-col pt-7"
      >
        {homePageProjects.map((project,idx) => (
          <ProjectCard {...project} key={idx}/>
        ))}
        <Button
          icon="arrow-top-right"
          iconPlace="after"
          isDecryptedText
          decryptedTextSpeed={5}
          className="py-3"
          onClick={() => {
            navigate("/services");
          }}
        >
          VIEW ALL PROJECT
        </Button>
      </div>
    </div>
  );
};

export default Showcase;
