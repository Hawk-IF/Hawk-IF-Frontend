import type { ReactNode } from "react";
import { LoaderCircle } from "lucide-react";

import { Button } from "@web/shared/components/ui/button";

type SubmitButtonProps = {
  isPending: boolean;
  children: ReactNode;
  pendingLabel?: string;
};

export default function SubmitButton({
  isPending,
  children,
  pendingLabel = "Aguarde...",
}: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled={isPending}
      className="
                h-12 w-full rounded-lg
                bg-emerald-900 text-base text-white
                shadow-sm
                hover:bg-emerald-800
                cursor-pointer
                hover:scale-102
                transition-all
                disabled:cursor-not-allowed
            "
    >
      {isPending ? (
        <>
          <LoaderCircle className="size-5 animate-spin" />
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </Button>
  );
}
