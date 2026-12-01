import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

type TextareaProps = ComponentProps<"textarea">;

function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "w-full min-w-0 min-h-32 resize-y rounded-xl border border-border bg-background px-4 py-3",
        "text-sm font-medium text-foreground outline-none",
        "placeholder:text-muted-foreground placeholder:font-normal",
        "transition-all duration-200",
        "hover:border-primary/50",
        "focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/10",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted",
        "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/10",
        className,
      )}
      {...props}
    />
  );
}

export default Textarea;
