import { initialKanbanState } from '../../data/initialKanbanState'
import BoardHeader from './BoardHeader'
import Board from './Board';

function BoardPage() {

  const kanbanState = initialKanbanState;
  console.log('kanbanState', kanbanState);

  return (
    <>
      <div className='min-h-screen bg-gray-50 p-2 sm:p-6'>
        <BoardHeader title={kanbanState.board.title} />
        <Board board={kanbanState.board} columns={kanbanState.columns} cards={kanbanState.cards} />
      </div>
    </>
  )
}

export default BoardPage