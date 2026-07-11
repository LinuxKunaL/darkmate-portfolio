import SectionPanel from "./SectionPanel";
import profileData from "@data/profile";
import stats from "@data/stats.json";

const statItems = [
  { value: `${stats.completedTasks}+`, label: ["Projects", "Completed"] },
  { value: `${stats.experience}Y+`, label: ["Years", "of Experience"] },
  { value: `${stats.clients}+`, label: ["Happy", "Clients"] },
];

export default function Hero() {
  return (
    <SectionPanel id="home" className="pt-16 xl:pt-24">
      <p className="text-lg text-neutral-500 dark:text-neutral-300">
        Hello, I'm{" "}
        <span className="font-semibold text-neutral-900 dark:text-white">
          Full-Stack Developer
        </span>
      </p>

      <h1 className="mt-4 text-4xl font-medium tracking-tight leading-[1.15] text-neutral-900 sm:text-5xl xl:text-6xl dark:text-white">
        I'm a Full-Stack Developer and{" "}
        <span className="inline-block rounded-full bg-neutral-900 px-4 py-0.5 font-semibold text-white dark:bg-white dark:text-black">
          React Native &amp; Web3
        </span>{" "}
        Developer Based in Pune.
      </h1>

      <p className="mt-8 max-w-2xl leading-relaxed text-neutral-400">
        {profileData.description}
      </p>

      <div className="mt-12 flex flex-wrap gap-10 sm:gap-16">
        {statItems.map(({ value, label }) => (
          <div key={value} className="flex items-center gap-4">
            <span className="text-5xl font-medium text-neutral-900 sm:text-6xl dark:text-white">
              {value}
            </span>
            <span className="text-sm leading-snug text-neutral-400">
              {label[0]}
              <br />
              {label[1]}
            </span>
          </div>
        ))}
      </div>
    </SectionPanel>
  );
}
