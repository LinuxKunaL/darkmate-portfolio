import { clsx } from "clsx";
import type React from "react";

type Props = {
  variant?: "solid" | "outline";
  className?: string;
  children: React.ReactNode[] | React.ReactNode | string;
};

const Badge = (props: Props) => {
  const variantStyles = {
    solid: "bg-neutral-750 border border-neutral-650 text-neutral-200",
    outline: "border border-blue-500 text-blue-500",
  };

  return (
    <div
      className={clsx(
        props.className,
        variantStyles[props.variant || "solid"],
        "inline-block px-3 py-1 rounded-full text-sm font-medium border border-border-default",
      )}
    >
      {props.children}
    </div>
  );
};
export default Badge;
