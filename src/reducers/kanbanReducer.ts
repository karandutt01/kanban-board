import type { kanbanAction } from "../types/kanaban.action.types";
import type { KanbanState } from "../types/kanban.types";

export function kanbanReducer(state: KanbanState, action: kanbanAction): KanbanState {
  switch (action.type) {

    case "ADD_CARD": {

      const { columnId, card } = action.payload;

      // 1. Check whether the target column exists
      const column = state.columns[columnId];
      if (!column) {
        return state;
      }

      // 2. Check whether a card with the same ID already exists Prevent duplicate card IDs
      if (state.cards[card.id]) {
        return state;
      }

      // 3. Add the new card to the cards object
      const updatedCards = {
        ...state.cards,
        [card.id]: card
      }

      // 4. Add the card ID to the target column
      const updatedColumns = {
        ...state.columns,
        [columnId]: {
          ...column,
          cardIds: [...column.cardIds, card.id]
        }
      }

      // 5. Return the updated state
      return {
        ...state,
        cards: updatedCards,
        columns: updatedColumns
      };
    }

    case "UPDATE_CARD": {

      const { cardId, updates } = action.payload;

      const existingCard = state.cards[cardId];

      if (!existingCard) {
        return state;
      }

      const updatedCard = {
        ...existingCard,
        ...updates
      }

      return {
        ...state,
        cards: {
          ...state.cards,
          [cardId]: updatedCard
        }
      }
    }

    case "DELETE_CARD": {

      const { cardId } = action.payload;

      if (!state.cards[cardId]) {
        return state;
      }

      const targetColumn = Object.values(state.columns).find(
        (column) => column.cardIds.includes(cardId)
      );

      if (!targetColumn) {
        return state;
      }

      const updatedCardIds = targetColumn.cardIds.filter(
        (existingCardId) => existingCardId !== cardId
      );

      const updatedCard = { ...state.cards };
      delete updatedCard[cardId];

      const updatedColumns = {
        ...state.columns,
        [targetColumn.id]: {
          ...targetColumn,
          cardIds: updatedCardIds
        }
      };

      return {
        ...state,
        cards: updatedCard,
        columns: updatedColumns
      };

    }

    default: return state
  }
}