import { cn } from "cn";
import { ComponentProps } from "react";

function Input({
  className,
  placeholder,
  id,
  name,
  ...props
}: {
  className?: string;
  placeholder?: string;
  id: string;
  name: string;
} & ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "w-full min-w-0 resize-y rounded-md border border-border bg-background px-4 py-3",
        "text-sm font-medium text-foreground outline-none",
        "placeholder:text-muted-foreground placeholder:font-normal",
        "transition-all duration-200",
        "hover:border-primary/50",
        "focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/10",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted",
        "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/10",
        className,
      )}
      id={id}
      name={name}
      placeholder={placeholder}
      {...props}
    />
  );
}

export default Input;
