import { Icon } from "@iconify/react";
import type { Theme } from "../hooks/useTheme";

type Props = {
  theme: Theme;
  onToggle: () => void;
};

export default function ThemeToggle({ theme, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="fixed right-4 top-4 z-50 flex size-11 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-neutral-900 shadow-lg transition-colors duration-300 hover:bg-neutral-100 dark:border-white/10 dark:bg-[#0c0c0d] dark:text-white dark:hover:bg-[#161617]"
    >
      <Icon
        icon={theme === "dark" ? "mdi:white-balance-sunny" : "mdi:moon-waning-crescent"}
        fontSize={20}
      />
    </button>
  );
}
