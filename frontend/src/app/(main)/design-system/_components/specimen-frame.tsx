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
        "ds-specimen min-w-0",
        className,
      )}
    >
      <div className="ds-specimen-head">
        <div className="min-w-0">
          {eyebrow && <p className="ds-specimen-label">{eyebrow}</p>}
          <h3>
            {title}
          </h3>
          {description && (
            <p className="ds-specimen-description">
              {description}
            </p>
          )}
        </div>
        {tokens.length > 0 && (
          <div className="ds-specimen-tokens" aria-label="관련 토큰">
            {tokens.map((token) => (
              <code key={token}>
                {token}
              </code>
            ))}
          </div>
        )}
      </div>
      <div className="ds-specimen-body">{children}</div>
    </section>
  );
}
