import { CircleAlert } from "lucide-react";

type ErrorAlertProps = {
  message?: string;
  title?: string;
};

export default function ErrorAlert({
  message,
  title = "Não foi possível continuar.",
}: ErrorAlertProps) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="
                flex items-start gap-3
                rounded-lg border border-red-200
                bg-red-50 px-4 py-3
                text-sm text-red-700
                animate-in fade-in slide-in-from-top-1
            "
    >
      <CircleAlert
        className="mt-0.5 size-5 shrink-0 text-red-600"
        aria-hidden="true"
      />

      <div className="space-y-0.5">
        <p className="font-semibold">{title}</p>
        <p className="text-red-600">{message}</p>
      </div>
    </div>
  );
}
