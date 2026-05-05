import { Icon } from "@iconify/react";
import profile from "@data/profile";

type Props = {};
export default function Footer({}: Props) {
  const year = new Date().getFullYear();

  const handleOpenUrl = (url: string) => {
    window.open(url);
  };

  return (
    <div className="p-5 sm:p-8 md:border border-neutral-650 border-b-0 flex justify-between sm:items-center flex-col sm:flex-row gap-4 xs:pb-0 pb-7 glass mt-auto relative z-10">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <p className="text-neutral-300 sm:ml-10 font-medium">
        &copy; {year} <span className="text-white font-bold">Kunal L.</span> All Rights Reserved
      </p>
      <div className="gap-3 flex flex-row mr-10 cursor-pointer">
        {[
          { icon: "akar-icons:x-fill", url: profile.x },
          { icon: "akar-icons:linkedin-fill", url: profile.linkedin },
          { icon: "akar-icons:github-fill", url: profile.github },
          { icon: "akar-icons:mention", url: profile.email },
        ].map((social, index) => (
          <div
            key={index}
            className="p-2.5 rounded-xl transition-all duration-300 bg-neutral-850/50 border border-neutral-700 social-icon backdrop-blur-sm"
            onClick={() => handleOpenUrl(social.url)}
          >
            <Icon icon={social.icon} className="text-neutral-100 text-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
