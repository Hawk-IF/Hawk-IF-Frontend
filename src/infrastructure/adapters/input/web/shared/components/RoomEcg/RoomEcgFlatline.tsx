import { memo, useEffect } from "react";
import { useAnimate } from "motion/react";

type RoomEcgFlatlineProps = {
  duration: number;
  color: string;
};

const SEGMENTS = [0, 120, 240, 360];

export const RoomEcgFlatline = memo(function RoomEcgFlatline({
  duration,
  color,
}: RoomEcgFlatlineProps) {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    const element = scope.current;
    if (!element) return;

    const controls = animate(
      element,
      { x: ["0%", "-50%"] },
      {
        duration,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      },
    );

    return () => controls.stop();
  }, [duration, animate, scope]);

  return (
    <g
      ref={scope}
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      style={{ willChange: "transform" }}
    >
      {SEGMENTS.map((offset) => (
        <path
          key={offset}
          d="M0 32 H120"
          transform={`translate(${offset} 0)`}
        />
      ))}
    </g>
  );
});
