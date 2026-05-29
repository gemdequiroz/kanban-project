import type { BoardAction, BoardState } from "./boardTypes";

export function boardReducer(
  state: BoardState,
  action: BoardAction,
): BoardState {
  switch (action.type) {
    case "RENAME_COLUMN":
      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId ? { ...col, title: action.title } : col,
        ),
      };

    case "ADD_CARD": {
      const id = crypto.randomUUID();
      return {
        ...state,
        cards: {
          ...state.cards,
          [id]: {
            id,
            title: action.title,
            details: action.details,
          },
        },
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cardIds: [...col.cardIds, id] }
            : col,
        ),
      };
    }

    case "DELETE_CARD": {
      if (!state.cards[action.cardId]) {
        return state;
      }
      const cards = { ...state.cards };
      delete cards[action.cardId];
      return {
        cards,
        columns: state.columns.map((col) => ({
          ...col,
          cardIds: col.cardIds.filter((id) => id !== action.cardId),
        })),
      };
    }

    case "MOVE_CARD": {
      const { cardId, toColumnId, toIndex } = action;
      if (!state.cards[cardId]) {
        return state;
      }

      const columns = state.columns.map((col) => ({
        ...col,
        cardIds: col.cardIds.filter((id) => id !== cardId),
      }));

      const targetColumn = columns.find((col) => col.id === toColumnId);
      if (!targetColumn) {
        return state;
      }

      const newCardIds = [...targetColumn.cardIds];
      const insertIndex = Math.min(Math.max(0, toIndex), newCardIds.length);
      newCardIds.splice(insertIndex, 0, cardId);

      return {
        ...state,
        columns: columns.map((col) =>
          col.id === toColumnId ? { ...col, cardIds: newCardIds } : col,
        ),
      };
    }

    default:
      return state;
  }
}

export function findColumnForCard(
  state: BoardState,
  cardId: string,
): string | undefined {
  return state.columns.find((col) => col.cardIds.includes(cardId))?.id;
}
