import { Icon } from "@iconify/react";

type Props = {
  id: string;
  badge?: string;
  badgeIcon?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
};

export default function SectionPanel({
  id,
  badge,
  badgeIcon,
  title,
  subtitle,
  children,
  className = "",
}: Props) {
  return (
    <section
      id={id}
      className={`scroll-mt-6 rounded-2xl border border-black/8 bg-white p-6 sm:p-10 xl:p-14 dark:border-white/8 dark:bg-[#0c0c0d] ${className}`}
    >
      {badge && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-neutral-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-neutral-300">
          {badgeIcon && (
            <Icon icon={badgeIcon} className="text-neutral-900 dark:text-white" fontSize={15} />
          )}
          {badge}
        </div>
      )}
      {title && (
        <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl xl:text-5xl dark:text-white">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="mt-3 max-w-2xl text-neutral-400">{subtitle}</p>
      )}
      <div className={badge || title ? "mt-10" : ""}>{children}</div>
    </section>
  );
}
