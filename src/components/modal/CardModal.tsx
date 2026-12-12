import { useEffect, useState } from "react";
import type { ICards } from "../../types/kanban.types";

interface AddCardModalProps {
  isOpen: boolean
  initialData: ICards | null
  onClose: () => void
  onSubmit: (cardData: {
    title: string,
    description: string
    priority: "low" | "medium" | "high";
  }) => void
}


function CardModal({ isOpen, onClose, initialData, onSubmit }: AddCardModalProps) {

  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState<ICards['priority']>('medium');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title)
      setDesc(initialData.description)
      setPriority(initialData.priority)
    } else {
      setTitle('')
      setDesc('')
      setPriority('medium')
    }
  }, [initialData])


  if (!isOpen) return null;


  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: desc.trim(),
      priority,
    })
  }

  return (
    <div role="dialog" aria-modal='true' className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full rounded-xl bg-white p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Add New Card</h2>
          <button type="button" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="card-title" className="mb-1 block text-sm font-medium">
              Title
            </label>
            <input type="text"
              className="w-full rounded border p-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter the title" />
          </div>

          <div>
            <label htmlFor="card-title" className="mb-1 block text-sm font-medium">
              Description
            </label>
            <input type="text"
              className="w-full rounded border p-2"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Enter the description" />
          </div>

          <div>
            <label htmlFor="card-priority" className="mb-1 block text-sm font-medium">
              Priority
            </label>
            <select
              id="card-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as ICards['priority'])}
              className="w-full rounded-lg border p-2"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CardModal