"use client";

import { useState } from "react";

type ColumnHeaderProps = {
  columnId: string;
  title: string;
  onRename: (columnId: string, title: string) => void;
};

export function ColumnHeader({ columnId, title, onRename }: ColumnHeaderProps) {
  const [value, setValue] = useState(title);

  const commit = () => {
    const trimmed = value.trim();
    if (trimmed && trimmed !== title) {
      onRename(columnId, trimmed);
    } else {
      setValue(title);
    }
  };

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.currentTarget.blur();
        }
        if (e.key === "Escape") {
          setValue(title);
          e.currentTarget.blur();
        }
      }}
      aria-label={`Rename column ${title}`}
      data-testid={`column-title-${columnId}`}
      className="w-full rounded-md border border-transparent bg-transparent px-1 py-0.5 text-lg font-semibold text-dark-navy outline-none transition-colors focus:border-accent-yellow focus:ring-2 focus:ring-accent-yellow/30"
    />
  );
}
