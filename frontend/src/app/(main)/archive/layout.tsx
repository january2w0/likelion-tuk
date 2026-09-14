import type { ReactNode } from "react";

export default function ArchiveLayout({ children }: { children: ReactNode }) {
  return (
    <div className="contents" data-footer-tone="light">
      {children}
    </div>
  );
}
