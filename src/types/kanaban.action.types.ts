import type { ICards, MoveCardPayload } from "./kanban.types"

export type kanbanAction = | {
  type: "ADD_CARD",
  payload: {
    columnId: string
    card: ICards
  }
}

  |

{
  type: "UPDATE_CARD"
  payload: {
    cardId: string
    updates: Partial<ICards>
  }
}

  |

{
  type: "DELETE_CARD"
  payload: {
    cardId: string
  }
}

  |

{
  type: "MOVE_CARD",
  payload: MoveCardPayload
}

