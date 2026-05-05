import { Icon } from "@iconify/react";
import experience from "@data/experience";
import ExperienceCard from "@components/ui/ExperienceCard";
import SectionReveal from "@components/motion/SectionReveal";

function MyExperience() {
  return (
    <SectionReveal delay={0.5}>
      <div aria-label="my experience" className="mt-20">
        <div aria-label="head" className="gap-3 flex flex-col mb-10">
          <h2 className="text-white text-3xl sm:text-4xl font-black tracking-tight flex flex-row gap-3 items-center">
            <Icon icon="material-symbols:work-history-outline" className="section-icon text-white" />
            Work Journey
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl font-medium">
            Professional trajectory focused on building scalable, user-centric applications and solving complex technical challenges.
          </p>
        </div>
        <div
          aria-label="experience list"
          className="flex flex-col gap-8"
        >
          {experience.map((item, idx) => (
            <SectionReveal key={idx} delay={0.1 * idx} direction="up">
              <ExperienceCard {...item} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
export default MyExperience;
