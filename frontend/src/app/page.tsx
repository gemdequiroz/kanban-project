import { KanbanBoardClient } from "@/components/KanbanBoardClient";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-accent-yellow/40 bg-gradient-to-r from-accent-yellow/30 via-white to-accent-pink/25 px-6 py-5 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-dark-navy">
          Project Board
        </h1>
        <p className="mt-1 text-sm text-gray-text">
          Drag cards between columns. Changes are not saved.
        </p>
      </header>
      <main className="flex-1 overflow-hidden px-6 py-6">
        <KanbanBoardClient />
      </main>
    </div>
  );
}
