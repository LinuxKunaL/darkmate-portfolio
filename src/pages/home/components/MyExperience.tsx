import Badge from "@components/ui/Badge";
import { Icon } from "@iconify/react";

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
                <img
                  src="https://framerusercontent.com/images/Qcpd0u6wUg3AAcZxr1nnMLYGHo.svg"
                  alt=""
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-neutral-25 text-lg text-nowrap sm:text-xl font-semibold flex gap-1">
                  Chintamani soft solutions{" "}
                  <Badge
                    variant="solid"
                    className="xs:block! hidden! opacity-70 py-0.5! w-fit"
                  >
                    Developer
                  </Badge>
                </span>
                <legend className="text-neutral-300 text-base font-semibold flex flex-row gap-2">
                  Fullstack
                  <Badge
                    variant="solid"
                    className="block! xs:hidden! opacity-70 py-0.5! w-fit"
                  >
                    Developer
                  </Badge>
                </legend>
              </div>
            </div>
            {/* {badge} */}
            <h2 className="text-neutral-25 text-2xl font-bold sm:block hidden">
              2024 - Present
            </h2>
          </div>
          <div className="p-4 border-t border-b border-neutral-750 sm:hidden">
            <h2 className="text-neutral-25 text-xl sm:text-2xl font-bold">
              2024 - Present
            </h2>
          </div>
          <div
            aria-label="description"
            className="p-4 bg-neutral-950 rounded-xl border border-neutral-750"
          >
            <span className="text-neutral-25 font-semibold">
              Frontend Developer
            </span>
            <p className="text-neutral-300 mt-1 sm:mt-2 sm:text-base text-sm font-medium">
              Headed product design initiatives, defined design strategy, and
              ensured alignment with business objectives for market-leading
              products.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default MyExperience;
