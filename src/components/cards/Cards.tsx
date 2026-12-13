import { PenBoxIcon, Trash } from 'lucide-react';
import type { ICards, MoveCardPayload } from '../../types/kanban.types'

interface CardsProps {
  cardData: ICards
  onEdit: (cardId: string) => void
  onDelete: (id: string) => void
  columnId: string
  cardIds: string[]
  onMoveCard: (payload: MoveCardPayload) => void
}

const priorityStyles = {
  low: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-red-100 text-red-700"
};

function Cards({ cardData, onEdit, onDelete, columnId, cardIds, onMoveCard }: CardsProps) {

  function handleDragStart(e: React.DragEvent) {
    const dragData = {
      sourceColumnId: columnId,
      cardId: cardData.id
    }

    e.dataTransfer.setData("text/plain", JSON.stringify(dragData))
    e.dataTransfer.effectAllowed = "move";
  }


  function handleDrop(e: React.DragEvent) {

    e.preventDefault();
    e.stopPropagation();

    const data = e.dataTransfer.getData('text/plain');
    if (!data) return;

    const { cardId, sourceColumnId } = JSON.parse(data);

    const rect = e.currentTarget.getBoundingClientRect();
    const middleY = rect.top + rect.height / 2;
    const dropPos = e.clientY > middleY;

    const targetIndex = cardIds.indexOf(cardData.id);
    let destinationIndex = targetIndex + (dropPos ? 1 : 0);

    // Same-column index adjustment
    // Check kar rahe hain ki dragged card aur target card same column mein hain ya nahi.

    if (sourceColumnId === columnId) {
      const sourceIndex = cardIds.indexOf(cardId);

      /* Agar dragged card ki position destination position se pehle tha, toh usko remove karne se destination ke indexes 
      ek position left shift ho jayenge. Isliye destination index ko 1 se decrement karte hain. */

      /*
      Suppose tumhare column mein cards hain: ["A", "B", "C", "D", "E"]
      Tum Card B ko drag karke Card D ke baad rakhna chahte ho.

      Expected result:["A", "C", "D", "B", "E"]. Ab dekho kya hota hai.

      Card D ka original index 3 hai. 
      Agar hum directly destinationIndex = 4 calculate karte hain (D ke baad), toh problem aa sakti hai. Kyun?

      Kyunki reducer pehle Card B ko remove karega: ["A", "C", "D", "E"]

      Ab Card D ka index 2 ho gaya, pehle 3 tha.
      Yaani source se card remove hone ke baad destination index shift ho gaya.

      Isi problem ko solve karne ke liye ye adjustment hai.
      */
      if (sourceIndex < destinationIndex) {
        destinationIndex--;
      }
    }

    /* Agar user card ko usi card par drop kar raha hai jise woh drag kar raha tha, toh kuch mat karo. 
      
    Example:

    - Dragged card = B
    - Target card = B

    Toh card ko khud ke relative move karne ka koi meaningful result nahi hai.
    Isliye early return kar rahe hain.
    
    */
    if (cardId === cardData.id) return;

    onMoveCard({
      cardId,
      sourceColumnId,
      destinationColumnId: columnId,
      destinationIndex
    })
  }

  return (

    <div draggable={true} onDragStart={handleDragStart} onDrop={handleDrop}>
      <div className='rounded-lg border bg-white p-3 shadow-sm mt-3 cursor-pointer'>
        <h3 className='font-semibold'>{cardData.title}</h3>
        <p className='mt-2 text-sm text-gray-500'>{cardData.description}</p>
        <div className='flex justify-between items-baseline gap-1'>

          <span className={`mt-3 rounded inline-block text-xs bg-gray-500 px-2 py-1 ${priorityStyles[cardData.priority]}`}>
            {cardData.priority}
          </span>
          <div className='flex gap-1'>
            <button className='text-black text-sm cursor-pointer' onClick={() => onEdit(cardData.id)}>
              <PenBoxIcon size={15} />
            </button>
            <button className='text-rose-900 text-sm cursor-pointer' onClick={() => onDelete(cardData.id)}>
              <Trash size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cards