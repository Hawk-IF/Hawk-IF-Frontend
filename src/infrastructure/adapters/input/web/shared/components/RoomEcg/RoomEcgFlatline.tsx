import { useEffect } from "react";
import { useAnimate } from "motion/react";

type RoomEcgFlatlineProps = {
  duration: number;
  color: string;
};

export function RoomEcgFlatline({ duration, color }: RoomEcgFlatlineProps) {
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
    >
      {Array.from({ length: 4 }, (_, index) => (
        <path
          key={index}
          d="M0 32 H120"
          transform={`translate(${index * 120} 0)`}
        />
      ))}
    </g>
  );
}
