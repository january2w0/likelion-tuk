import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusTones = {
  neutral: "neutral",
  information: "information",
  positive: "positive",
  warning: "warning",
  danger: "danger",
} as const;

type StatusTone = keyof typeof statusTones;

function StatusBadge({
  className,
  tone = "neutral",
  showIndicator = true,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  tone?: StatusTone;
  showIndicator?: boolean;
}) {
  return (
    <Badge
      data-slot="status-badge"
      data-tone={tone}
      variant={statusTones[tone]}
      className={cn("gap-1.5", className)}
      {...props}
    >
      {showIndicator ? (
        <span
          data-slot="status-indicator"
          className="size-1.5 shrink-0 rounded-full bg-current"
          aria-hidden="true"
        />
      ) : null}
      {children}
    </Badge>
  );
}

export { StatusBadge, type StatusTone };
