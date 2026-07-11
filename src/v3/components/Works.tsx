import { useState } from "react";
import { Icon } from "@iconify/react";
import SectionPanel from "./SectionPanel";
import { webProjects, androidProjects, web3Projects } from "@data/showcase";
import type { TProject } from "types/showcase";

type TFilter = "all" | "web" | "android" | "web3";

// webProjects already contains web3Projects, so "all" is web + android
const allProjects: TProject[] = [...webProjects, ...androidProjects];

const filters: { key: TFilter; label: string }[] = [
  { key: "all", label: "All Work" },
  { key: "web", label: "Web" },
  { key: "android", label: "Android" },
  { key: "web3", label: "Web3" },
];

const byFilter: Record<TFilter, TProject[]> = {
  all: allProjects,
  web: webProjects,
  android: androidProjects,
  web3: web3Projects,
};

export default function Works() {
  const [filter, setFilter] = useState<TFilter>("all");

  return (
    <SectionPanel
      id="works"
      badge="My Works"
      badgeIcon="mdi:rocket-launch-outline"
      title="Check Out My Latest Works"
    >
      <div className="mb-8 flex flex-wrap gap-3">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`cursor-pointer rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-300 ${
              filter === key
                ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
                : "border-black/10 text-neutral-500 hover:border-black/30 hover:text-neutral-900 dark:border-white/10 dark:text-neutral-300 dark:hover:border-white/30 dark:hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {byFilter[filter].map((project) => {
          const githubUrl = project.link;
          // Falls back to the main link until real live URLs are added in showcase.ts
          const liveUrl = project.liveLink || project.link;

          return (
            <div
              key={project.title}
              className="group flex flex-col gap-5 rounded-xl border border-black/8 bg-[#f7f7f6] p-4 transition-colors duration-300 hover:border-black/25 dark:border-white/8 dark:bg-[#101011] dark:hover:border-white/25"
            >
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer noopener"
                className="overflow-hidden rounded-lg border border-black/5 aspect-video dark:border-white/5"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </a>

              <div className="flex flex-1 flex-col gap-3 px-1 pb-2">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed text-neutral-400">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/10 bg-black/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:border-white/15 dark:bg-white/10 dark:text-neutral-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-3 pt-3">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white dark:border-white/15 dark:text-white dark:hover:bg-white dark:hover:text-black"
                  >
                    <Icon icon="mdi:github" fontSize={17} />
                    GitHub
                  </a>
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white dark:border-white/15 dark:text-white dark:hover:bg-white dark:hover:text-black"
                  >
                    <Icon icon="mdi:open-in-new" fontSize={15} />
                    Live Preview
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionPanel>
  );
}
