import { arrayMove } from "@dnd-kit/sortable";
import { BoardState, KanbanCardItem } from "@/types/kanban";

export type BoardAction =
  | { type: "RENAME_COLUMN"; columnId: string; title: string }
  | {
      type: "ADD_CARD";
      columnId: string;
      title: string;
      details: string;
      assignee: string;
    }
  | { type: "DELETE_CARD"; columnId: string; cardId: string }
  | { type: "MOVE_CARD"; activeId: string; overId: string };

export function findColumnByItemId(state: BoardState, id: string) {
  return state.columns.find(
    (col) => col.id === id || col.cards.some((card) => card.id === id)
  );
}

export function boardReducer(
  state: BoardState,
  action: BoardAction
): BoardState {
  switch (action.type) {
    case "RENAME_COLUMN": {
      const trimmed = action.title.trim();
      if (!trimmed) return state;

      return {
        columns: state.columns.map((col) =>
          col.id === action.columnId ? { ...col, title: trimmed } : col
        ),
      };
    }

    case "ADD_CARD": {
      const title = action.title.trim();
      const assignee = action.assignee.trim();
      const details = action.details.trim();
      if (!title || !assignee) return state;

      const newCard: KanbanCardItem = {
        id: `card-${crypto.randomUUID()}`,
        title,
        details,
        assignee,
      };

      return {
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cards: [...col.cards, newCard] }
            : col
        ),
      };
    }

    case "DELETE_CARD": {
      return {
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? {
                ...col,
                cards: col.cards.filter((card) => card.id !== action.cardId),
              }
            : col
        ),
      };
    }

    case "MOVE_CARD": {
      const { activeId, overId } = action;
      if (activeId === overId) return state;

      const activeColumn = findColumnByItemId(state, activeId);
      const overColumn = findColumnByItemId(state, overId);
      if (!activeColumn || !overColumn) return state;

      const activeIndex = activeColumn.cards.findIndex(
        (c) => c.id === activeId
      );
      if (activeIndex === -1) return state;

      if (activeColumn.id === overColumn.id) {
        const overIndex = overColumn.cards.findIndex((c) => c.id === overId);
        if (overIndex === -1) return state;

        return {
          columns: state.columns.map((col) =>
            col.id === activeColumn.id
              ? { ...col, cards: arrayMove(col.cards, activeIndex, overIndex) }
              : col
          ),
        };
      }

      const movingCard = activeColumn.cards[activeIndex];
      const overIndex = overColumn.cards.findIndex((c) => c.id === overId);
      const insertIndex = overIndex === -1 ? overColumn.cards.length : overIndex;

      return {
        columns: state.columns.map((col) => {
          if (col.id === activeColumn.id) {
            return {
              ...col,
              cards: col.cards.filter((c) => c.id !== activeId),
            };
          }
          if (col.id === overColumn.id) {
            const nextCards = [...col.cards];
            nextCards.splice(insertIndex, 0, movingCard);
            return { ...col, cards: nextCards };
          }
          return col;
        }),
      };
    }
  }
}
