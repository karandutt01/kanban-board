export interface Board {
  id: string
  title: string
  columnIds: string[]
}

export interface Columns {
  id: string
  title: string
  cardIds: string[]
}

export interface ICards {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high";
}

export interface KanbanState {
  board: Board
  columns: Record<string, Columns>
  cards: Record<string, ICards>
}

export interface MoveCardPayload {
  cardId: string
  sourceColumnId: string
  destinationColumnId: string
  destinationIndex: number
}
