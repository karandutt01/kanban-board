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

    case "MOVE_CARD":

      const { cardId, sourceColumnId, destinationColumnId, destinationIndex } = action.payload

      const sourceColumn = state.columns[sourceColumnId];
      const destinationColumn = state.columns[destinationColumnId];

      if (!cardId || !sourceColumn || !destinationColumn) {
        return state
      }

      // Verify card exists
      if (!state.cards[cardId]) {
        return state;
      }

      // Verify card belongs to source column
      if (!sourceColumn.cardIds.includes(cardId)) {
        return state
      }

      // Remove card ID from source column
      const removingCardIdFromSource = sourceColumn.cardIds.filter((existingCardId) => existingCardId != cardId);


      //Case1: Same-column reordering
      if (sourceColumnId === destinationColumnId) {

        const updatedCardIds = [...removingCardIdFromSource];

        const insertIndex = Math.max(0, Math.min(destinationIndex, updatedCardIds.length));

        updatedCardIds.splice(insertIndex, 0, cardId);

        return {
          ...state,
          columns: {
            ...state.columns,
            [sourceColumnId]: {
              ...sourceColumn,
              cardIds: updatedCardIds,
            },
          },
        }
      }


      // Case2: Cross-column movement from one column to other column -> To-do -> In Progress
      const updatedDestinationCardIds = [
        ...destinationColumn.cardIds,
      ];

      const insertIndex = Math.max(0, Math.min(destinationIndex, updatedDestinationCardIds.length));
      updatedDestinationCardIds.splice(insertIndex, 0, cardId);

      return {
        ...state,
        columns: {
          ...state.columns,
          [sourceColumnId]: {
            ...sourceColumn,
            cardIds: removingCardIdFromSource,
          },
          [destinationColumnId]: {
            ...destinationColumn,
            cardIds: updatedDestinationCardIds,
          },
        },
      }

    default: return state
  }
}