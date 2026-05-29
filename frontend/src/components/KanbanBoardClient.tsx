"use client";

import dynamic from "next/dynamic";

export const KanbanBoardClient = dynamic(
  () => import("./KanbanBoard").then((mod) => mod.KanbanBoard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 items-center justify-center text-sm text-gray-text">
        Loading board...
      </div>
    ),
  },
);
