import type { TExperience } from "types/experience";
import Badge from "./Badge";

export default function ExperienceCard({
  description,
  descriptionHeader,
  icon,
  name,
  position,
  role,
  working,
}: TExperience) {
  return (
    <div className="p-5 flex flex-col gap-6 glass-card rounded-2xl experience-card relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div
        aria-label="head"
        className="flex flex-row justify-between items-start sm:items-center"
      >
        <div className="flex gap-4">
          <div
            aria-label="icon"
            className="p-1.5 border border-neutral-700 justify-center items-center flex rounded-xl size-14 bg-neutral-850/80 shadow-inner group-hover:border-white/20 transition-colors duration-300"
          >
            <img src={icon} alt={name} className="size-full object-contain" />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-neutral-25 text-lg sm:text-xl font-bold flex flex-wrap gap-2 items-center">
              {name}
              <Badge
                variant="accent"
                className="opacity-90 py-0.5"
              >
                {position}
              </Badge>
            </span>
            <div className="text-neutral-300 text-sm font-semibold tracking-wide uppercase">
              {role}
            </div>
          </div>
        </div>
        <div className="text-right hidden sm:block">
          <h2 className="text-white text-2xl font-black tracking-tighter">
            {working.from} — {working.to}
          </h2>
        </div>
      </div>

      <div className="sm:hidden border-t border-neutral-800/50 pt-4">
        <h2 className="text-white text-xl font-black">
          {working.from} — {working.to}
        </h2>
      </div>

      <div
        aria-label="description"
        className="p-5 bg-neutral-950/40 rounded-xl border border-neutral-800/50 group-hover:border-white/10 transition-colors duration-300"
      >
        <span className="text-neutral-50 font-bold text-base flex items-center gap-2">
          <div className="size-1.5 rounded-full bg-white"></div>
          {descriptionHeader}
        </span>
        <p className="text-neutral-400 mt-2 sm:text-base text-sm font-medium leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
