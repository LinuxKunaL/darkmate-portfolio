import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

const items = [
  { id: "home", icon: "mdi:home-variant-outline", label: "Home" },
  { id: "skills", icon: "mdi:lightning-bolt-outline", label: "Skills" },
  { id: "services", icon: "mdi:briefcase-outline", label: "Services" },
  { id: "works", icon: "mdi:rocket-launch-outline", label: "Works" },
  { id: "experience", icon: "mdi:timeline-clock-outline", label: "Experience" },
  { id: "contact", icon: "mdi:map-marker-outline", label: "Contact" },
];

export default function NavRail() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="section navigation"
      className="hidden xl:flex flex-col gap-2 shrink-0 self-center h-fit rounded-full border border-black/8 bg-white p-2 dark:border-white/8 dark:bg-[#0c0c0d]"
    >
      {items.map(({ id, icon, label }) => (
        <button
          key={id}
          title={label}
          aria-label={label}
          onClick={() => scrollTo(id)}
          className={`flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 ${
            active === id
              ? "bg-neutral-900 text-white dark:bg-white dark:text-black"
              : "text-neutral-400 hover:bg-black/5 hover:text-neutral-900 dark:hover:bg-white/5 dark:hover:text-white"
          }`}
        >
          <Icon icon={icon} fontSize={20} />
        </button>
      ))}
    </nav>
  );
}
