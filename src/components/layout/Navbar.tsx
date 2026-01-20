import Badge from "@components/ui/Badge";

type Props = {};
export default function Navbar({}: Props) {
  return (
    <div className="p-6 border border-neutral-650 flex justify-between items-center">
      <Badge variant="solid">
        <div className="flex gap-2 items-center p-2">
          <div className="size-2 rounded-full bg-success-500">
            <div className="size-2 rounded-full animate-ping bg-success-500" />
          </div>
          Available For Work
        </div>
      </Badge>
      <div className="flex flex-row gap-3 items-center">
        <p className="text-base font-semibold text-neutral-300">
          Local Time ( IST )
        </p>
        <div className="rounded-xl border border-neutral-700 bg-neutral-850 px-4 py-3">
          <p className="text-base leading-none font-semibold tracking-[0.07em] text-neutral-100">
            18:31:33
          </p>
        </div>
      </div>
    </div>
  );
}
