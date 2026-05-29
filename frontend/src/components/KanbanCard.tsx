"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card } from "@/lib/boardTypes";

type KanbanCardProps = {
  card: Card;
  onDelete: (cardId: string) => void;
};

export function KanbanCard({ card, onDelete }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      data-testid={`card-${card.id}`}
      className={`group rounded-lg border bg-white p-3 shadow-sm ${
        isDragging
          ? "pointer-events-none border-accent-yellow/30"
          : "border-accent-pink/25 hover:border-accent-yellow/60"
      }`}
      aria-hidden={isDragging}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          className="mt-0.5 flex-1 cursor-grab text-left active:cursor-grabbing"
          {...attributes}
          {...listeners}
          aria-label={`Drag card ${card.title}`}
        >
          <h3 className="text-sm font-semibold text-dark-navy">{card.title}</h3>
          {card.details ? (
            <p className="mt-1 text-xs leading-relaxed text-gray-text">
              {card.details}
            </p>
          ) : null}
        </button>
        <button
          type="button"
          onClick={() => onDelete(card.id)}
          data-testid={`delete-card-${card.id}`}
          aria-label={`Delete card ${card.title}`}
          className="shrink-0 rounded px-1.5 py-0.5 text-xs text-accent-pink transition-colors hover:bg-accent-pink/10 hover:text-accent-pink"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
