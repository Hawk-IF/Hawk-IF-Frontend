import { memo, useEffect } from "react";
import { useAnimate } from "motion/react";

type RoomEcgPulseProps = {
  duration: number;
  color: string;
  path: string;
};

const SEGMENTS = [0, 120, 240, 360];

export const RoomEcgPulse = memo(function RoomEcgPulse({
  duration,
  color,
  path,
}: RoomEcgPulseProps) {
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
  }, [duration, path, animate, scope]);

  return (
    <g
      ref={scope}
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ willChange: "transform" }}
    >
      {SEGMENTS.map((offset) => (
        <path key={offset} d={path} transform={`translate(${offset} 0)`} />
      ))}
    </g>
  );
});
