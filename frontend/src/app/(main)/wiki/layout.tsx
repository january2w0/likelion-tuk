import type { ReactNode } from "react";

export default function WikiLayout({ children }: { children: ReactNode }) {
  return (
    <div className="contents" data-footer-tone="light">
      {children}
    </div>
  );
}
