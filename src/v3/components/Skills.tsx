import SectionPanel from "./SectionPanel";
import stacks from "@data/stacks.json";

// Proficiency per stack title (design shows a % + progress bar per skill)
const levels: Record<string, number> = {
  JavaScript: 95,
  TypeScript: 90,
  "React js": 95,
  "React Native": 85,
  "Tailwind Css": 95,
  "Node js": 90,
  MongoDB: 85,
  Solidity: 75,
};

export default function Skills() {
  return (
    <SectionPanel
      id="skills"
      badge="My Skills"
      badgeIcon="mdi:lightning-bolt-outline"
      title="My Advantages"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {stacks.map((stack) => {
          const level = levels[stack.title] ?? 80;
          return (
            <a
              key={stack.title}
              href={stack.link}
              target="_blank"
              rel="noreferrer noopener"
              className="group relative flex flex-col gap-5 rounded-xl border border-black/8 bg-[#f7f7f6] p-6 transition-colors duration-300 hover:border-black/25 dark:border-white/8 dark:bg-[#101011] dark:hover:border-white/20"
            >
              <span className="absolute right-5 top-5 rounded-full border border-black/10 px-3 py-1 text-xs font-semibold text-neutral-500 dark:border-white/10 dark:text-neutral-300">
                {level}%
              </span>

              <div className="flex items-center gap-4">
                <img
                  src={stack.image}
                  alt={stack.title}
                  loading="lazy"
                  className="size-10 object-contain"
                />
                <div className="flex flex-col">
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    {stack.title}
                  </h3>
                  <span className="text-xs text-neutral-400">{stack.description}</span>
                </div>
              </div>

              <div className="h-1 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-neutral-900 dark:bg-white"
                  style={{ width: `${level}%` }}
                />
              </div>
            </a>
          );
        })}
      </div>
    </SectionPanel>
  );
}
