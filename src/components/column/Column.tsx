import type { ICards, Columns, MoveCardPayload } from '../../types/kanban.types'
import Cards from '../cards/Cards'

interface ColumnProps {
  columnData: Columns
  cards: Record<string, ICards>;
  onAddCard: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onMoveCard: (payload: MoveCardPayload) => void;
}

function Column({ columnData, cards, onAddCard, onEdit, onDelete, onMoveCard }: ColumnProps) {

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
  }


  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    e.stopPropagation();

    const data = e.dataTransfer?.getData("text/plain");
    if (!data) return

    const { cardId, sourceColumnId } = JSON.parse(data);

    let destinationIndex = 0;
    if (!Object.keys(columnData).length) {

      destinationIndex = columnData.cardIds.length;
    }

    onMoveCard({
      cardId,
      sourceColumnId,
      destinationColumnId: columnData.id,
      destinationIndex
    } as MoveCardPayload);
  }


  return (
    <div className="min-w-72 w-72 shrink-0 rounded-xl bg-gray-100 p-3"
      onDragOver={handleDragOver} onDrop={handleDrop}>

      {/* Column Header */}
      <div className='font-semibold mt-3'>
        {columnData.title}
        <span className="ml-2 text-sm text-gray-500">({columnData.cardIds.length})</span>
      </div>

      {/* Cards List */}
      <div className="space-y-3">
        {
          columnData.cardIds.map((cardId) => (
            <Cards key={cardId}
              cardData={cards[cardId]}
              columnId={columnData.id}
              cardIds={columnData.cardIds}
              onEdit={onEdit}
              onDelete={onDelete}
              onMoveCard={onMoveCard}
            />
          ))
        }
      </div>

      {/* Add Card Button */}
      <button onClick={() => onAddCard(columnData.id)}>
        Add Card +
      </button>
    </div>

  )
}

export default Column