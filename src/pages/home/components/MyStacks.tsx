import { Icon } from "@iconify/react";
import stacks from "@data/stacks.json";

const MyStacks = () => {
  return (
    <div aria-label="my stacks" className="mt-10">
      <div aria-label="head" className="gap-2 flex flex-col">
        <h2 className="text-neutral-25 text-xl sm:text-2xl font-bold flex flex-row gap-2 items-center">
          <Icon icon="material-symbols:stacks" />
          My Stacks
        </h2>
        <p className="text-neutral-300 text-base sm:text-lg">
          Commitment to staying updated with the latest design trends and
          techniques.
        </p>
      </div>
      <div className="border-t border-neutral-700 border-dashed mt-6 gap-3 md:gap-5 flex-col pt-7 grid md:grid-cols-2">
        {stacks.map((item, idx) => (
          <div
            onClick={()=>window.open(item.link)}
            className="flex group flex-row justify-between items-center bg-neutral-900 p-3 rounded-2xl border border-neutral-750 hover:bg-neutral-850 transition-all cursor-pointer"
            key={idx}
          >
            <div className="flex gap-2 items-center">
              <div className="size-12 p-2 bg-neutral-800 rounded-md border border-neutral-650 flex justify-center items-center">
                <img
                  src={item.image}
                  alt={item.title}
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-neutral-50 text-base font-semibold">
                  {item.title}
                </span>
                <p className="text-neutral-300 text-sm font-semibold">
                  {item.description}
                </p>
              </div>
            </div>
            <Icon
              icon="material-symbols:arrow-right-alt"
              className="text-neutral-350 text-3xl group-hover:-rotate-45 group-hover:text-neutral-100 transition-all"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
export default MyStacks;
