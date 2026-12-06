import type { KanbanState } from '../../types/kanban.types'
import Column from '../column/Column';


function Board({ board, columns, cards }: KanbanState) {
  return (
    <>
      <div className='flex items-start mt-6 pb-3 overflow-auto gap-4'>

        {
          board.columnIds.map((columnId) => (
            <Column
              key={columnId}
              columnData={columns[columnId]}
              cards={cards}
            />
          ))
        }
      </div>
    </>
  )
}

export default Board