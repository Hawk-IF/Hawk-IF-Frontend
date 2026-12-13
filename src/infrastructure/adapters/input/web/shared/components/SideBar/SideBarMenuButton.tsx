import { type ComponentProps } from "react";
import { PanelLeft } from "lucide-react";
import { useSidebar } from "@web/shared/components/ui/sidebar";

type SideBarMenuButtonProps = ComponentProps<"button">;

export default function SideBarMenuButton({
  className = "",
  onClick,
  ...props
}: SideBarMenuButtonProps) {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      type="button"
      onClick={(e) => {
        toggleSidebar();
        onClick?.(e);
      }}
      className={`z-100 rounded-lg w-fit cursor-pointer ${className}`}
      {...props}
    >
      <PanelLeft className="size-6 text-white" />
    </button>
  );
}
