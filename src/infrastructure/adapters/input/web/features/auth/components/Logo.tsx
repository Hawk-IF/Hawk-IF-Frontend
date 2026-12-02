import { useState } from "react";
import type { HTMLAttributes } from "react";

import HawkIFLogo from "@web/assets/images/logos/HawkIF_Logo256x256.png";

type LogoProps = HTMLAttributes<HTMLElement>;

export default function Logo({ className }: LogoProps) {
  const [isJumping, setIsJumping] = useState(false);

  return (
    <button
      type="button"
      aria-label="Hawk IF"
      onClick={() => setIsJumping(true)}
      onAnimationEnd={() => setIsJumping(false)}
      className={`
                ${className}
                z-10 grid
                size-[clamp(9rem,20vw,18rem)] aspect-square
                shrink-0 place-items-center
                bg-neutral-950
                cursor-pointer
                motion-safe:animate-[logo-float_6s_ease-in-out_infinite]
                ${isJumping ? "motion-safe:animate-[logo-jump_750ms_ease-in-out]" : ""}
            `}
    >
      <img
        src={HawkIFLogo}
        alt="Hawk IF Logo"
        className="size-full object-cover"
      />
    </button>
  );
}
