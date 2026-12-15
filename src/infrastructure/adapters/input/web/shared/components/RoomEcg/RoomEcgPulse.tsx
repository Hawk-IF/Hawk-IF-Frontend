import { useEffect } from "react";
import { useAnimate } from "motion/react";

type RoomEcgPulseProps = {
  duration: number;
  color: string;
  path: string;
};

export function RoomEcgPulse({ duration, color, path }: RoomEcgPulseProps) {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    const controls = animate(
      scope.current,
      { x: "-50%" },
      {
        duration,
        ease: "linear",
        repeat: Infinity,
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
      strokeLinejoin="round"
    >
      {Array.from({ length: 4 }, (_, index) => (
        <path key={index} d={path} transform={`translate(${index * 120} 0)`} />
      ))}
    </g>
  );
}
