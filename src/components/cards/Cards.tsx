import type { ICards } from '../../types/kanban.types'

interface CardsProps {
  cardData: ICards
  onEdit: (cardId: string) => void
}

const priorityStyles = {
  low: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-red-100 text-red-700"
};

function Cards({ cardData, onEdit }: CardsProps) {
  return (
    <div className='rounded-lg border bg-white p-3 shadow-sm mt-3'>
      <h3 className='font-semibold'>{cardData.title}</h3>
      <p className='mt-2 text-sm text-gray-500'>{cardData.description}</p>
      <span className={`mt-3 rounded inline-block text-xs bg-gray-500 px-2 py-1 ${priorityStyles[cardData.priority]}`}>
        {cardData.priority}
      </span>
      <button className='text-black text-sm p-3' onClick={() => onEdit(cardData.id)}>Edit</button>
    </div>
  )
}

export default Cards