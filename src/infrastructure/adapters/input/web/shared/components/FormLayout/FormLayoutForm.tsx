import { type ReactNode } from "react";
import { Button } from "@web/shared/components/ui/button";

export type FormLayoutFormProps = {
  children: ReactNode;
  onSubmit: React.SubmitEventHandler<HTMLFormElement>;
  submitLabel?: string;
  cancelLabel?: string;
  isSubmitting?: boolean;
  onCancel?: () => void;
};

export function FormLayoutForm({
  children,
  onSubmit,
  submitLabel = "Salvar",
  cancelLabel = "Cancelar",
  isSubmitting = false,
  onCancel,
}: FormLayoutFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col justify-between rounded-xl h-full"
    >
      <div className="py-5">{children}</div>

      <div className="flex justify-between gap-3 py-5 border-t border-slate-200">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="
                        hover:bg-slate-50 
                        border-slate-200
                        hover:scale-102
                        transition-all 
                        cursor-pointer p-5.5 shadow-sm hover:shadow-lg 
                        text-black-900
                    "
          >
            {cancelLabel}
          </Button>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="
                    bg-emerald-900 hover:bg-emerald-800 
                    hover:scale-102
                    transition-all 
                    cursor-pointer p-5.5 shadow-sm hover:shadow-lg 
                    text-white
                "
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
