import { Icon } from "@iconify/react";

type Props = {};
export default function Footer({}: Props) {
  const year = new Date().getFullYear();
  return (
    <div className="p-5 sm:p-8 md:border border-neutral-650 border-b-0 flex justify-between sm:items-center flex-col sm:flex-row gap-4 xs:pb-0 pb-7">
      <p className="text-neutral-300 sm:ml-10">
        @{year}, All Rights Reserved
      </p>
      <div className="gap-3 flex flex-row mr-10">
        <div className="p-2 rounded-xl bg-neutral-850 border border-neutral-700">
          <Icon icon="akar-icons:x-fill" className="text-neutral-100" />
        </div>
        <div className="p-2 rounded-xl bg-neutral-850 border border-neutral-700">
          <Icon icon="akar-icons:linkedin-fill" className="text-neutral-100" />
        </div>
        <div className="p-2 rounded-xl bg-neutral-850 border border-neutral-700">
          <Icon icon="akar-icons:github-fill" className="text-neutral-100" />
        </div>
        <div className="p-2 rounded-xl bg-neutral-850 border border-neutral-700">
          <Icon icon="akar-icons:mention" className="text-neutral-100" />
        </div>
      </div>
    </div>
  );
}
