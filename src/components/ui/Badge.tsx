import { clsx } from "clsx";
import type React from "react";

type Props = {
  variant?: "solid" | "outline" | "accent";
  className?: string;
  children: React.ReactNode[] | React.ReactNode | string;
};

const Badge = (props: Props) => {
  const variantStyles = {
    solid: "bg-neutral-750 border border-neutral-650 text-neutral-200",
    outline: "border border-white/40 text-white",
    accent: "badge-accent font-semibold",
  };

  return (
    <div
      className={clsx(
        props.className,
        variantStyles[props.variant || "solid"],
        "inline-block px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md transition-all duration-300",
      )}
    >
      {props.children}
    </div>
  );
};
export default Badge;
