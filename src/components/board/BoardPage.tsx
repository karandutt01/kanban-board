import { initialKanbanState } from '../../data/initialKanbanState'
import BoardHeader from './BoardHeader'
import Board from './Board';
import { useReducer, useState } from 'react';
import { kanbanReducer } from '../../reducers/kanbanReducer';
import CardModal from '../modal/CardModal';
import type { ICards, MoveCardPayload } from '../../types/kanban.types';

function BoardPage() {

  const [state, dispatch] = useReducer(kanbanReducer, initialKanbanState);
  const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);
  const [selectedColumnId, setSelectedColumnId] = useState<string | null>(null);
  const [isEditMode, setEditMode] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);

  const handleAddCardModal = (columnId: string) => {
    setIsAddCardModalOpen(true)
    setSelectedColumnId(columnId);
  }

  const handleSubmit = (cardData: {
    title: string;
    description: string;
    priority: "low" | "medium" | "high";
  }) => {
    if (!selectedColumnId) {
      return;
    }

    dispatch({
      type: "ADD_CARD",
      payload: {
        columnId: selectedColumnId,
        card: {
          id: crypto.randomUUID(),
          ...cardData
        }
      }
    })

    setIsAddCardModalOpen(false);
    setSelectedColumnId(null);
  }

  function handleEdit(cardId: string) {
    setEditMode(true);
    setSelectedCardId(cardId);
  }

  const selectedCard = selectedCardId ? state.cards[selectedCardId] : null

  function handleUpdateSubmit(cardData: Partial<ICards>) {

    if (!selectedCardId) {
      return;
    }

    dispatch({
      type: "UPDATE_CARD",
      payload: {
        cardId: selectedCardId,
        updates: cardData
      }
    })

    setEditMode(false)
    setSelectedCardId(null);
  }

  function handleDelete(cardId: string) {
    console.log('cardId', cardId)

    if (!cardId) {
      return;
    }

    dispatch({
      type: "DELETE_CARD",
      payload: {
        cardId: cardId
      }
    })
  }

  function handleMoveCard({ cardId, sourceColumnId, destinationColumnId, destinationIndex }: MoveCardPayload) {

    dispatch({
      type: "MOVE_CARD",
      payload: {
        cardId: cardId,
        sourceColumnId: sourceColumnId,
        destinationColumnId: destinationColumnId,
        destinationIndex: destinationIndex
      }
    })
  }

  return (
    <>
      <div className='min-h-screen bg-gray-50 p-2 sm:p-6'>
        <BoardHeader title={state.board.title} />
        <Board board={state.board}
          columns={state.columns}
          cards={state.cards}
          onAddCard={handleAddCardModal}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onMoveCard={handleMoveCard} />
        {
          isAddCardModalOpen && <CardModal
            isOpen={isAddCardModalOpen}
            initialData={null}
            onClose={() => {
              setIsAddCardModalOpen(false);
              setSelectedColumnId(null);
            }}
            onSubmit={handleSubmit} />
        }

        {
          isEditMode && selectedCard && (
            <CardModal
              isOpen={isEditMode}
              initialData={selectedCard}
              onClose={() => {
                setEditMode(false);
                setSelectedCardId(null);
              }}
              onSubmit={handleUpdateSubmit} />
          )
        }
      </div>
    </>
  )
}

export default BoardPage