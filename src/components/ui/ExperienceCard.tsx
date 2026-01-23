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
    <div className="p-4 flex flex-col gap-6 bg-neutral-900 rounded-xl border border-neutral-750">
      <div
        aria-label="head"
        className="flex flex-row justify-between items-center"
      >
        <div className="flex gap-3">
          <div
            aria-label="icon"
            className="p-0.5 xs:p-1 border border-neutral-700 justify-center items-center flex rounded-xl xs:size-14 size-11 bg-neutral-750"
          >
            <img src={icon} alt="" />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-neutral-25 text-lg text-nowrap sm:text-xl font-semibold flex gap-1">
              {name}{" "}
              <Badge
                variant="solid"
                className="xs:block! hidden! opacity-70 py-0.5! w-fit"
              >
                {position}
              </Badge>
            </span>
            <legend className="text-neutral-300 text-base font-semibold flex flex-row gap-2">
              {role}
              <Badge
                variant="solid"
                className="block! xs:hidden! opacity-70 py-0.5! w-fit"
              >
                {position}
              </Badge>
            </legend>
          </div>
        </div>
        <h2 className="text-neutral-25 text-2xl font-bold sm:block hidden">
          {working.from} - {working.to}
        </h2>
      </div>
      <div className="p-4 border-t border-b border-neutral-750 sm:hidden">
        <h2 className="text-neutral-25 text-xl sm:text-2xl font-bold">
          {working.from} - {working.to}
        </h2>
      </div>
      <div
        aria-label="description"
        className="p-4 bg-neutral-950 rounded-xl border border-neutral-750"
      >
        <span className="text-neutral-25 font-semibold">
          {descriptionHeader}
        </span>
        <p className="text-neutral-300 mt-1 sm:mt-2 sm:text-base text-sm font-medium">
          {description}
        </p>
      </div>
    </div>
  );
}
