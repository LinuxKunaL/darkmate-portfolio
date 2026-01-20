import DecryptedText from "@components/motion/DecryptedText";
import { Icon } from "@iconify/react";
import clsx from "clsx";

type Props = {
  icon?: string;
  children?: React.ReactNode | string;
  isDecryptedText?: boolean;
  className?: string;
  iconPlace?: "after" | "before";
  url?: string;
};
export default function Button({
  icon,
  children,
  className,
  url,
  isDecryptedText = false,
  iconPlace = "before",
}: Props) {
  return (
    <div
      onClick={() => url && window.open(url)}
      className={clsx(
        "bg-neutral-800 border border-neutral-700 px-4 py-2 text-center hover:text-neutral-100 transition-all text-neutral-300 font-semibold text-lg justify-center rounded-xl gap-2 flex flex-row items-center hover:bg-neutral-700 cursor-pointer select-none",
        className,
      )}
    >
      {iconPlace == "before" && <Icon icon={`mdi:${icon}`} fontSize={25} />}
      {isDecryptedText ? (
        <DecryptedText text={children as string} speed={70} />
      ) : (
        children
      )}
      {iconPlace == "after" && <Icon icon={`mdi:${icon}`} fontSize={25} />}
    </div>
  );
}
