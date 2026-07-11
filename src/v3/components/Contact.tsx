import { useState } from "react";
import { Icon } from "@iconify/react";
import SectionPanel from "./SectionPanel";
import profileData from "@data/profile";

const contactItems = [
  {
    icon: "mdi:github",
    label: "GitHub",
    value: "@LinuxKunaL",
    url: profileData.github,
  },
  {
    icon: "mdi:linkedin",
    label: "LinkedIn",
    value: "Kunal Lokhande",
    url: profileData.linkedin,
  },
  {
    icon: "ri:twitter-x-fill",
    label: "X / Twitter",
    value: "@kunal_linux",
    url: profileData.x,
  },
];

type TStatus = "idle" | "sending" | "success" | "error";

const inputClasses =
  "w-full rounded-lg border border-black/10 bg-transparent px-5 py-4 text-neutral-900 placeholder:text-neutral-400 outline-none transition-colors duration-300 focus:border-black/40 dark:border-white/10 dark:text-white dark:focus:border-white/40";

export default function Contact() {
  const [status, setStatus] = useState<TStatus>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "bdf267d7-9c0b-4ab6-b1dc-58ffe33f6060",
          subject: `New message from ${formData.get("name")} — Portfolio`,
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <SectionPanel
      id="contact"
      badge="Contact Us"
      badgeIcon="mdi:map-marker-outline"
      title="Let's make your brand brilliant!"
    >
      {/* Contact form — powered by Web3Forms */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            autoComplete="name"
            className={inputClasses}
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Your Email"
            autoComplete="email"
            className={inputClasses}
          />
        </div>

        <textarea
          name="message"
          required
          placeholder="Your Message"
          rows={7}
          className={`${inputClasses} resize-y`}
        />

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full cursor-pointer rounded-lg border border-black/15 py-4 text-sm font-bold uppercase tracking-[0.2em] text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white disabled:cursor-wait disabled:opacity-60 dark:border-white/15 dark:text-white dark:hover:bg-white dark:hover:text-black"
        >
          {status === "sending" ? "Sending..." : "Send A Message"}
        </button>

        {status === "success" && (
          <p className="text-center text-sm font-semibold text-neutral-900 dark:text-white">
            ✓ Message sent — I'll get back to you soon!
          </p>
        )}
        {status === "error" && (
          <p className="text-center text-sm font-semibold text-red-500">
            Something went wrong. Please try again or reach me directly via email.
          </p>
        )}
      </form>

      {/* Other channels */}
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {contactItems.map(({ icon, label, value, url }) => (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center justify-between gap-4 rounded-xl border border-black/8 bg-[#f7f7f6] p-5 transition-colors duration-300 hover:border-black/25 dark:border-white/8 dark:bg-[#101011] dark:hover:border-white/20"
          >
            <div className="flex items-center gap-3">
              <Icon icon={icon} fontSize={24} className="text-neutral-900 dark:text-white" />
              <div className="flex flex-col">
                <span className="text-xs text-neutral-400">{label}</span>
                <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                  {value}
                </span>
              </div>
            </div>
            <Icon
              icon="mdi:arrow-top-right"
              fontSize={16}
              className="text-neutral-400 transition-colors duration-300 group-hover:text-neutral-900 dark:group-hover:text-white"
            />
          </a>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4 rounded-xl border border-black/8 bg-[#f7f7f6] p-5 dark:border-white/8 dark:bg-[#101011]">
        <Icon
          icon="mdi:map-marker-outline"
          fontSize={24}
          className="text-neutral-900 dark:text-white"
        />
        <div className="flex flex-col">
          <span className="text-xs text-neutral-400">Address</span>
          <span className="text-sm font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
            Pune, Maharashtra, India
          </span>
        </div>
      </div>

      <p className="mt-12 border-t border-black/8 pt-6 text-center text-sm text-neutral-400 dark:border-white/8">
        © {new Date().getFullYear()} {profileData.name} — Built with React &amp; Tailwind CSS
      </p>
    </SectionPanel>
  );
}
