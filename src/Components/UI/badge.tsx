import type { ReactNode } from "react";
import { cn } from "@/helpers/utils";
export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "warning" | "purple" | "danger";
}) {
  return <span className={cn("badge", `badge-${tone}`)}>{children}</span>;
}
