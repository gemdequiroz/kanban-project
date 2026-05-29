"use client";

import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useReducer, useState } from "react";
import { dummyBoard } from "@/data/dummyBoard";
import { boardReducer, findColumnForCard } from "@/lib/boardReducer";
import { resolveDropTarget } from "@/lib/dragUtils";
import type { Card } from "@/lib/boardTypes";
import { KanbanColumn } from "./KanbanColumn";

export function KanbanBoard() {
  const [state, dispatch] = useReducer(boardReducer, dummyBoard);
  const [activeCard, setActiveCard] = useState<Card | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    const card = state.cards[event.active.id as string];
    setActiveCard(card ?? null);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) {
      return;
    }

    const cardId = active.id as string;
    const fromColumnId = findColumnForCard(state, cardId);
    if (!fromColumnId) {
      return;
    }

    const target = resolveDropTarget(state, over.id as string, cardId);
    if (!target || target.toColumnId === fromColumnId) {
      return;
    }

    dispatch({
      type: "MOVE_CARD",
      cardId,
      fromColumnId,
      toColumnId: target.toColumnId,
      toIndex: target.toIndex,
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveCard(null);
    const { active, over } = event;
    if (!over) {
      return;
    }

    const cardId = active.id as string;
    const fromColumnId = findColumnForCard(state, cardId);
    if (!fromColumnId) {
      return;
    }

    const target = resolveDropTarget(state, over.id as string, cardId);
    if (!target) {
      return;
    }

    const { toColumnId, toIndex } = target;
    const column = state.columns.find((col) => col.id === fromColumnId);
    const currentIndex = column?.cardIds.indexOf(cardId) ?? -1;

    if (fromColumnId === toColumnId) {
      if (currentIndex === toIndex || currentIndex === toIndex - 1) {
        return;
      }
    }

    dispatch({
      type: "MOVE_CARD",
      cardId,
      fromColumnId,
      toColumnId,
      toIndex,
    });
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div
        data-testid="kanban-board"
        className="flex gap-4 overflow-x-auto pb-6"
      >
        {state.columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            cards={state.cards}
            onRename={(columnId, title) =>
              dispatch({ type: "RENAME_COLUMN", columnId, title })
            }
            onAddCard={(columnId, title, details) =>
              dispatch({ type: "ADD_CARD", columnId, title, details })
            }
            onDeleteCard={(cardId) =>
              dispatch({ type: "DELETE_CARD", cardId })
            }
          />
        ))}
      </div>

      <DragOverlay dropAnimation={null}>
        {activeCard ? (
          <div className="w-72 rounded-lg border-2 border-accent-yellow bg-white p-3 shadow-xl ring-2 ring-accent-pink/40">
            <h3 className="text-sm font-semibold text-dark-navy">
              {activeCard.title}
            </h3>
            {activeCard.details ? (
              <p className="mt-1 text-xs text-gray-text">{activeCard.details}</p>
            ) : null}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
