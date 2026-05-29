import type { BoardState } from "./boardTypes";
import { findColumnForCard } from "./boardReducer";

export function resolveDropTarget(
  state: BoardState,
  overId: string,
  activeCardId: string,
): { toColumnId: string; toIndex: number } | null {
  if (overId.startsWith("col-")) {
    const column = state.columns.find((col) => col.id === overId);
    if (!column) {
      return null;
    }
    return { toColumnId: overId, toIndex: column.cardIds.length };
  }

  if (overId === activeCardId) {
    const columnId = findColumnForCard(state, activeCardId);
    if (!columnId) {
      return null;
    }
    const column = state.columns.find((col) => col.id === columnId);
    return {
      toColumnId: columnId,
      toIndex: column?.cardIds.indexOf(activeCardId) ?? 0,
    };
  }

  const toColumnId = findColumnForCard(state, overId);
  if (!toColumnId) {
    return null;
  }

  const column = state.columns.find((col) => col.id === toColumnId);
  return {
    toColumnId,
    toIndex: column?.cardIds.indexOf(overId) ?? 0,
  };
}
