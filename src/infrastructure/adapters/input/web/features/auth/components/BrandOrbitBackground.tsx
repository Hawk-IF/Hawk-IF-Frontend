import BrandOrbitRing from "./BrandOrbitRing";

export default function BrandOrbitBackground() {
  return (
    <div
      className="
                -z-1
                absolute
                inset-0 left-1/2 -translate-x-1/2
                h-full w-[150%]
                bg-[radial-gradient(circle_at_42%_48%,#205c4d_0%,#124c3e_55%,#003a30_100%)] 
                motion-safe:animate-[gradient-pulse_6s_ease-in-out_infinite]
                motion-safe:fade-in motion-safe:zoom-in-95
                motion-safe:duration-1000
                overflow-hidden
            "
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative aspect-square w-full flex items-center justify-center">
          <BrandOrbitRing percentage={83} duration={25} nodeSize={90} />
          <BrandOrbitRing percentage={62} duration={15} nodeSize={60} reverse />
          <BrandOrbitRing percentage={51} duration={18} nodeSize={50} />
          <BrandOrbitRing percentage={35} duration={12} reverse />
        </div>
      </div>
    </div>
  );
}
