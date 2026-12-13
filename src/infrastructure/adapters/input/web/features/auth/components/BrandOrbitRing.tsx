import BrandOrbitNode from "./BrandOrbitNode";

type BrandOrbitRingProps = {
  percentage: number;
  duration?: number;
  reverse?: boolean;
  nodeSize?: number;
};

export default function BrandOrbitRing({
  percentage,
  duration = 30,
  reverse = false,
  nodeSize,
}: BrandOrbitRingProps) {
  return (
    <div
      className={`
                absolute inset-0 m-auto
                rounded-full border border-white/25
                animate-[orbit_var(--orbit-duration)_linear_infinite]
                ${reverse && "direction-[reverse]"}
            `}
      style={
        {
          width: `${percentage}%`,
          height: `${percentage}%`,
          "--orbit-duration": `${duration}s`,
        } as React.CSSProperties
      }
    >
      <BrandOrbitNode size={nodeSize} />
    </div>
  );
}
