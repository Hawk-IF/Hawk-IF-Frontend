import Logo from "../../../shared/components/Logo";
import BrandOrbitRing from "./BrandOrbitRing";

type BrandOrbitPanelProps = {
  reverse?: boolean;
};

export default function BrandOrbitPanel({
  reverse = false,
}: BrandOrbitPanelProps) {
  return (
    <aside
      className="
                relative 
                h-full w-1/2 
                shrink-0
            "
    >
      <div
        className={`
                absolute
                ${reverse ? "right-0 translate-x-[35%]" : "left-0 translate-x-[-35%]"} top-1/2
                -translate-y-1/2
                aspect-square 2xl:w-[150%] w-[160%]
                rounded-full
                bg-size-[200%_200%]
                bg-[radial-gradient(circle_at_42%_48%,#205c4d_0%,#124c3e_55%,#003a30_100%)]
                motion-safe:animate-[gradient-pulse_6s_ease-in-out_infinite]
                motion-safe:fade-in motion-safe:zoom-in-95
                motion-safe:duration-1000
                shadow-[0_0_30px_2px_rgba(0,0,0,0.6)]
            `}
      >
        <div className="absolute inset-0 grid place-items-center">
          <BrandOrbitRing
            percentage={83}
            duration={25}
            nodeSize={90}
            reverse={!reverse}
          />
          <BrandOrbitRing
            percentage={62}
            duration={15}
            nodeSize={60}
            reverse={reverse}
          />
          <BrandOrbitRing
            percentage={51}
            duration={18}
            nodeSize={50}
            reverse={!reverse}
          />
          <BrandOrbitRing percentage={35} duration={12} reverse={reverse} />

          <Logo className="rounded-full overflow-hidden" />
        </div>
      </div>
    </aside>
  );
}
