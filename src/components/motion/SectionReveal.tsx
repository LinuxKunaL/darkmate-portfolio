import type React from "react";

type Props = {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
};

export default function SectionReveal({ children, className = "" }: Props) {
  return <div className={className}>{children}</div>;
}
