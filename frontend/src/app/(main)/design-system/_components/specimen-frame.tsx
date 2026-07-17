import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SpecimenFrame({
  title,
  description,
  eyebrow,
  children,
  className,
  tokens = [],
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  tokens?: string[];
}) {
  return (
    <section
      className={cn(
        "ds-surface min-w-0 overflow-hidden rounded-lg elevation-1",
        className,
      )}
    >
      <div className="grid gap-4 border-b border-border px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:px-5">
        <div className="min-w-0">
          {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
          <h3 className="text-base font-semibold leading-snug text-foreground">
            {title}
          </h3>
          {description && (
            <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground text-pretty">
              {description}
            </p>
          )}
        </div>
        {tokens.length > 0 && (
          <div className="flex flex-wrap gap-1.5 sm:max-w-[280px] sm:justify-end">
            {tokens.map((token) => (
              <span
                key={token}
                className="ds-token-badge inline-flex rounded-sm px-2 py-1 font-mono text-[10px] leading-none"
              >
                {token}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="min-w-0 p-4 sm:p-5">{children}</div>
    </section>
  );
}
