import { Icon } from "@iconify/react";

type Props = {};
export default function Footer({}: Props) {
  const year = new Date().getFullYear();
  return (
    <div className="p-8 border border-neutral-650 border-b-0 flex justify-between items-center">
      <p className="text-neutral-300 ml-10">@{year}, All Rights Reserved</p>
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
