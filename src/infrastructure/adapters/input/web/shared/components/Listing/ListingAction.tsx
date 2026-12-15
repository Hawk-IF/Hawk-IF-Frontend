import type { LucideIcon } from "lucide-react";

import { Button } from "@web/shared/components/ui/button";

type ListingActionProps = {
  icon: LucideIcon;
  label: string;
  onClick?: (() => void) | null;
};

const ListingAction = ({ icon: Icon, label, onClick }: ListingActionProps) => {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      onClick={onClick ?? undefined}
      disabled={!onClick}
      className="size-8 text-slate-500 hover:text-emerald-700 cursor-pointer hover:scale-105 transition-all disabled:opacity-40 disabled:hover:scale-100"
    >
      <Icon className="size-4" />
    </Button>
  );
};

export default ListingAction;
