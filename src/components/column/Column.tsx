import type { ICards, Columns } from '../../types/kanban.types'
import Cards from '../cards/Cards'

interface ColumnProps {
  columnData: Columns
  cards: Record<string, ICards>;
  onAddCard: (columnId: string) => void
  onEdit: (columnId: string) => void
}

function Column({ columnData, cards, onAddCard, onEdit }: ColumnProps) {
  return (
    <div className="min-w-72 w-72 shrink-0 rounded-xl bg-gray-100 p-3">

      {/* Column Header */}
      <div className='font-semibold mt-3'>
        {columnData.title}
        <span className="ml-2 text-sm text-gray-500">({columnData.cardIds.length})</span>
      </div>

      {/* Cards List */}
      <div className="space-y-3">
        {
          columnData.cardIds.map((cardId) => (
            <>
              <Cards key={cardId} cardData={cards[cardId]} onEdit={onEdit} />
            </>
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