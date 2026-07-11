import SectionPanel from "./SectionPanel";
import experienceData from "@data/experience";

type TimelineEntry = {
  from: string;
  to: string;
  role: string;
  company: string;
  description: string;
};

const timeline: TimelineEntry[] = [
  ...experienceData.map((exp) => ({
    from: exp.working.from,
    to: exp.working.to,
    role: `${exp.role} ${exp.position}`,
    company: exp.name.trim(),
    description: exp.description,
  })),
  {
    from: "2022",
    to: "2024",
    role: "Freelance Full-Stack Developer",
    company: "Self-Employed",
    description:
      "Two years of freelance MERN-stack work — building web apps, dashboards and mobile experiences for clients.",
  },
];

export default function Experience() {
  return (
    <SectionPanel
      id="experience"
      badge="My Resume"
      badgeIcon="mdi:timeline-clock-outline"
      title="Work Experience"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {timeline.map(({ from, to, role, company, description }) => (
          <div key={`${company}-${from}`} className="flex flex-col items-center text-center">
            <span className="text-sm font-semibold text-neutral-500 dark:text-neutral-300">
              {from} - {to}
            </span>

            <div className="relative my-5 flex w-full items-center">
              <div className="h-px w-full bg-black/10 dark:bg-white/10" />
              <span className="absolute left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-neutral-900 dark:bg-white" />
            </div>

            <h3 className="text-xl font-semibold text-neutral-900 sm:text-2xl dark:text-white">
              {role}
            </h3>
            <span className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              [ At {company} ]
            </span>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
              {description}
            </p>
          </div>
        ))}
      </div>
    </SectionPanel>
  );
}
