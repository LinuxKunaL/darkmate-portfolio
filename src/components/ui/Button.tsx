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
  variant?: "default" | "accent";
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
  variant = "default",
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
        "btn-glow border sm:text-base text-sm px-5 py-2.5 text-center transition-all duration-300 font-bold justify-center rounded-xl gap-2 flex flex-row items-center cursor-pointer select-none",
        variant === "accent" 
          ? "bg-white/10 border-white/20 text-white hover:bg-white/20" 
          : "bg-neutral-800/40 border-neutral-700 text-neutral-300 hover:text-white hover:bg-neutral-700/60",
        className,
        isActive &&
          "bg-white/20! text-white! border-dashed border-white/50!",
      )}
    >
      {iconPlace == "before" && icon && <Icon icon={icon.includes(":") ? icon : `mdi:${icon}`} fontSize={22} className={variant === "accent" ? "text-white" : ""} />}
      {children && children.toString().trim() !== "" && (
        <span className={clsx(isActive && "text-white")}>
          {isDecryptedText ? (
            <DecryptedText text={children as string} speed={decryptedTextSpeed} />
          ) : (
            children
          )}
        </span>
      )}
      {iconPlace == "after" && icon && <Icon icon={icon.includes(":") ? icon : `mdi:${icon}`} fontSize={22} className={variant === "accent" ? "text-white" : ""} />}
    </div>
  );
}
