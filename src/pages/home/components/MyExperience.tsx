import { Icon } from "@iconify/react";
import experience from "@data/experience";

import ExperienceCard from "@components/ui/ExperienceCard";

function MyExperience() {
  return (
    <div aria-label="my experience" className="mt-10">
      <div aria-label="head" className="gap-2 flex flex-col">
        <h2 className="text-neutral-25 text-xl sm:text-2xl font-bold flex flex-row gap-2 items-center">
          <Icon icon="material-symbols:work-history-outline" />
          My Experience
        </h2>
        <p className="text-neutral-300 text-base sm:text-lg">
          Navigating diverse environments with adaptability and expertise for
          holistic <br /> solutions.
        </p>
      </div>
      <div
        aria-label="experience list"
        className="border-t flex border-neutral-700 border-dashed mt-6 gap-5 flex-col pt-7"
      >
        {experience.map((item) => (
          <ExperienceCard {...item} />
        ))}
      </div>
    </div>
  );
}
export default MyExperience;
