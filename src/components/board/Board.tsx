import type { KanbanState } from '../../types/kanban.types'
import Column from '../column/Column';


interface BoardProps extends KanbanState {
  onAddCard: (columnId: string) => void
  onEdit: (columnId: string) => void
}

function Board({ board, columns, cards, onAddCard, onEdit }: BoardProps) {

  return (
    <>
      <div className='flex items-start mt-6 pb-3 overflow-auto gap-4'>

        {
          board.columnIds.map((columnId) => (
            <Column
              key={columnId}
              columnData={columns[columnId]}
              cards={cards}
              onAddCard={onAddCard}
              onEdit={onEdit}
            />
          ))
        }
      </div>
    </>
  )
}

export default Board