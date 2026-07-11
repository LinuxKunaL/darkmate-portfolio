import { Icon } from "@iconify/react";
import profileData from "@data/profile";

const socials = [
  { icon: "mdi:github", url: profileData.github, label: "GitHub" },
  { icon: "mdi:linkedin", url: profileData.linkedin, label: "LinkedIn" },
  { icon: "ri:twitter-x-fill", url: profileData.x, label: "X" },
];

export default function ProfileCard() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-black/8 bg-white dark:border-white/8 dark:bg-[#0c0c0d]">
      <div className="flex flex-col items-center gap-6 p-8 sm:p-10">
        <img
          src={profileData.profileImage}
          alt={profileData.name}
          className="w-56 max-w-full rounded-2xl border border-black/10 object-cover aspect-square dark:border-white/10"
        />

        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-300">
            Full-Stack Developer
          </span>
          <p className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white">
            Hi, I'm {profileData.name}
          </p>
        </div>

        <div className="flex flex-row gap-3">
          {socials.map(({ icon, url, label }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={label}
              className="flex size-11 items-center justify-center rounded-full border border-black/10 text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white dark:border-white/10 dark:text-white dark:hover:bg-white dark:hover:text-black"
            >
              <Icon icon={icon} fontSize={19} />
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 border-t border-black/8 dark:border-white/8">
        <a
          href={profileData.email}
          target="_blank"
          rel="noreferrer noopener"
          className="border-r border-black/8 py-5 text-center text-sm font-semibold text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white dark:border-white/8 dark:text-white dark:hover:bg-white dark:hover:text-black"
        >
          Contact Us
        </a>
        <a
          href={profileData.github}
          target="_blank"
          rel="noreferrer noopener"
          className="py-5 text-center text-sm font-semibold text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white dark:text-white dark:hover:bg-white dark:hover:text-black"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}
