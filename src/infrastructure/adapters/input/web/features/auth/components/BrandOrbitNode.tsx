type BrandOrbitNodeProps = {
  size?: number;
};

export default function BrandOrbitNode({ size = 32 }: BrandOrbitNodeProps) {
  return (
    <span
      aria-hidden="true"
      className={`
                absolute top-1/2 right-0
                grid -translate-y-1/2 translate-x-1/2
                place-items-center rounded-full
                border-2 border-emerald-600 bg-emerald-950/70
                animate-[node-pulse_3s_ease-in-out_infinite]
            `}
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      <span
        className="
                size-[72%] rounded-full
                bg-[radial-gradient(circle_at_35%_30%,#ffce91_0%,#ff913c_45%,#f36b13_100%)]
                shadow-[0_0_12px_rgba(255,137,48,0.65),0_0_24px_rgba(255,137,48,0.2)]
            "
      />
    </span>
  );
}
