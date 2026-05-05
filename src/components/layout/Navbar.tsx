import Badge from "@components/ui/Badge";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type Props = {};
export default function Navbar({ }: Props) {
  const { pathname } = useLocation();
  const navigation = useNavigate();

  const [time, setTime] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 p-5 md:p-6 md:border md:justify-self-auto sm:justify-self-center w-full md:w-auto sm:w-[80%] border-neutral-650 flex justify-between items-center transition-all duration-500 ${scrolled
          ? "glass border-b border-b-transparent shadow-2xl shadow-black/20"
          : ""
        }`
      }
    >
      <div className="flex flex-row gap-3">
        <Badge variant="solid">
          <div className="flex gap-2 items-center p-2">
            <div className="size-2 rounded-full bg-white relative">
              <div className="size-2 rounded-full animate-ping bg-white absolute inset-0" />
            </div>
            Available For Work
          </div>
        </Badge>
        {pathname != "/" && (
          <div
            className="border size-11 text-center border-neutral-700 bg-neutral-850 rounded-xl p-2 cursor-pointer hover:border-white/20 transition-all duration-300"
            onClick={() => navigation("/")}
          >
            <Icon
              icon="mdi:arrow-back"
              className="text-neutral-200"
              fontSize={25}
            />
          </div>
        )}
      </div>
      <div className="hidden md:flex flex-row gap-3 items-center">
        <p className="text-base font-semibold text-neutral-300">
          Local Time ( IST )
        </p>
        <div className="rounded-xl border border-neutral-700 bg-neutral-850/50 backdrop-blur-sm px-4 py-3">
          <p className="text-base leading-none font-semibold tracking-[0.07em] text-white">
            {time}
          </p>
        </div>
      </div>
    </div>
  );
}
