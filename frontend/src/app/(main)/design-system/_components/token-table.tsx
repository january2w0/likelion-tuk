import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type TokenTableColumn<T> = {
  header: string;
  className?: string;
  render: (row: T) => ReactNode;
};

export function TokenTable<T>({
  rows,
  columns,
  getRowKey,
  className,
}: {
  rows: readonly T[];
  columns: readonly TokenTableColumn<T>[];
  getRowKey: (row: T) => string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "ds-surface overflow-hidden rounded-lg elevation-1",
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="spec-table w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border font-mono text-[10px] uppercase text-muted-foreground">
              {columns.map((column) => (
                <th
                  key={column.header}
                  className={cn("px-4 py-3 font-semibold", column.className)}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={getRowKey(row)} className="transition-colors">
                {columns.map((column) => (
                  <td
                    key={column.header}
                    data-label={column.header}
                    className={cn("px-4 py-3 align-middle", column.className)}
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
