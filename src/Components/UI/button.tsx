import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/helpers/utils";
export const Button = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost" | "danger";
    size?: "sm" | "lg";
  }
>(({ variant = "primary", size, className, type = "button", ...props }, ref) => (
  <button
    ref={ref}
    type={type}
    className={cn("button", `button-${variant}`, size && `button-${size}`, className)}
    {...props}
  />
));
Button.displayName = "Button";
