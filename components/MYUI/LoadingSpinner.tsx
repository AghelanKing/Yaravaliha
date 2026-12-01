import { cn } from "@/lib/utils";

type SpinnerSize = "sm" | "md" | "lg";

const sizeStyles: Record<
  SpinnerSize,
  { ring: string; text: string; gap: string }
> = {
  sm: { ring: "size-5 border-2", text: "text-xs", gap: "gap-2" },
  md: { ring: "size-8 border-[3px]", text: "text-sm", gap: "gap-2.5" },
  lg: { ring: "size-12 border-4", text: "text-sm", gap: "gap-3" },
};

interface LoadingSpinnerProps {
  size?: SpinnerSize;
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

function LoadingSpinner({
  size = "md",
  label,
  fullScreen = false,
  className,
}: LoadingSpinnerProps) {
  const { ring, text, gap } = sizeStyles[size];

  const spinner = (
    <span
      role="status"
      aria-live="polite"
      aria-label={label ?? "در حال بارگذاری"}
      className={cn("inline-flex flex-col items-center", gap, className)}
    >
      <span
        aria-hidden
        className={cn(
          "animate-spin rounded-full border-primary/20 border-t-primary",
          ring,
        )}
        style={{ animationDuration: "0.8s" }}
      />

      {label ? (
        <span className={cn("font-medium text-muted-foreground", text)}>
          {label}
        </span>
      ) : (
        <span className="sr-only">در حال بارگذاری…</span>
      )}
    </span>
  );

  if (!fullScreen) return spinner;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 backdrop-blur-sm">
      {spinner}
    </div>
  );
}

export default LoadingSpinner;
