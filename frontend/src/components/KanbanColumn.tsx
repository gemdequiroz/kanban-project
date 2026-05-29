"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { BoardState } from "@/lib/boardTypes";
import { AddCardForm } from "./AddCardForm";
import { ColumnHeader } from "./ColumnHeader";
import { KanbanCard } from "./KanbanCard";

type KanbanColumnProps = {
  column: BoardState["columns"][number];
  cards: BoardState["cards"];
  onRename: (columnId: string, title: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
};

export function KanbanColumn({
  column,
  cards,
  onRename,
  onAddCard,
  onDeleteCard,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  const columnCards = column.cardIds
    .map((id) => cards[id])
    .filter((card): card is NonNullable<typeof card> => Boolean(card));

  return (
    <section
      data-testid={`column-${column.id}`}
      className="flex w-72 shrink-0 flex-col rounded-2xl border border-accent-yellow/30 bg-white/80 p-3 shadow-sm backdrop-blur-sm"
    >
      <div className="mb-3 rounded-lg bg-gradient-to-r from-accent-yellow/25 via-accent-pink/15 to-accent-yellow/10 px-2 py-2">
        <div className="border-b-2 border-accent-yellow pb-2">
          <ColumnHeader
            key={column.title}
            columnId={column.id}
            title={column.title}
            onRename={onRename}
          />
          <p className="mt-1 text-xs text-gray-text">
            {columnCards.length} {columnCards.length === 1 ? "card" : "cards"}
          </p>
        </div>
      </div>

      <div
        ref={setNodeRef}
        className={`flex min-h-[12rem] flex-1 flex-col gap-2 rounded-xl p-2 transition-colors ${
          isOver
            ? "bg-accent-yellow/15 ring-2 ring-accent-pink/40"
            : "bg-gradient-to-b from-accent-pink/5 to-accent-yellow/5"
        }`}
      >
        <SortableContext
          items={column.cardIds}
          strategy={verticalListSortingStrategy}
        >
          {columnCards.length === 0 ? (
            <p className="py-4 text-center text-xs text-gray-text">
              No cards yet
            </p>
          ) : (
            columnCards.map((card) => (
              <KanbanCard key={card.id} card={card} onDelete={onDeleteCard} />
            ))
          )}
        </SortableContext>

        <AddCardForm columnId={column.id} onAdd={onAddCard} />
      </div>
    </section>
  );
}
