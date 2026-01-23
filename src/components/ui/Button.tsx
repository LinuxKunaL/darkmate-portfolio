import DecryptedText from "@components/motion/DecryptedText";
import { Icon } from "@iconify/react";
import clsx from "clsx";

type Props = {
  icon?: string;
  children?: React.ReactNode | string;
  isDecryptedText?: boolean;
  className?: string;
  decryptedTextSpeed?: number;
  isActive?: boolean;
  onClick?: () => void;
  iconPlace?: "after" | "before";
  url?: string;
};
export default function Button({
  icon,
  children,
  className,
  url,
  isActive = false,
  isDecryptedText = false,
  decryptedTextSpeed = 70,
  iconPlace = "before",
  onClick,
}: Props) {
  return (
    <div
      onClick={() => {
        if (url) {
          window.open(url);
        } else {
          if (onClick) {
            onClick();
          }
        }
      }}
      className={clsx(
        "bg-neutral-800 border  border-neutral-700 sm:text-lg text-base px-4 py-2 text-center hover:text-neutral-100 transition-all text-neutral-300 font-semibold justify-center rounded-xl gap-2 flex flex-row items-center hover:bg-neutral-700 cursor-pointer select-none",
        className,
        isActive &&
          "bg-neutral-700! text-neutral-100! border-dashed border-neutral-600!",
      )}
    >
      {iconPlace == "before" && <Icon icon={`mdi:${icon}`} fontSize={25} />}
      {isDecryptedText ? (
        <DecryptedText text={children as string} speed={decryptedTextSpeed} />
      ) : (
        children
      )}
      {iconPlace == "after" && <Icon icon={`mdi:${icon}`} fontSize={25} />}
    </div>
  );
}
