import Badge from "@components/ui/Badge";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type Props = {};
export default function Navbar({}: Props) {
  const { pathname } = useLocation();
  const navigation = useNavigate();

   const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-5 md:p-6 md:border md:justify-self-auto sm:justify-self-center md:w-auto sm:w-[80%] border-neutral-650 flex justify-between items-center">
      <div className="flex flex-row gap-3">
        <Badge variant="solid">
          <div className="flex gap-2 items-center p-2">
            <div className="size-2 rounded-full bg-success-500">
              <div className="size-2 rounded-full animate-ping bg-success-500" />
            </div>
            Available For Work
          </div>
        </Badge>
        {pathname != "/" && (
          <div
            className="border size-11 text-center border-neutral-700 bg-neutral-850 rounded-xl p-2 cursor-pointer"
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
        <div className="rounded-xl border border-neutral-700 bg-neutral-850 px-4 py-3">
          <p className="text-base leading-none font-semibold tracking-[0.07em] text-neutral-100">
            {time}
          </p>
        </div>
      </div>
    </div>
  );
}
