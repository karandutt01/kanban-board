import type { KanbanState } from '../../types/kanban.types'
import Column from '../column/Column';


interface BoardProps extends KanbanState {
  onAddCard: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onMoveCard: (payload: any) => void
}

function Board({ board, columns, cards, onAddCard, onEdit, onDelete, onMoveCard }: BoardProps) {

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
              onDelete={onDelete}
              onMoveCard={onMoveCard}
            />
          ))
        }
      </div>
    </>
  )
}

export default Board