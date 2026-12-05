
import type { KanbanState } from "../types/kanban.types";

export const initialKanbanState: KanbanState = {
  board: {
    id: "board-1",
    title: "Frontend Interview Preparation",
    columnIds: ["todo", "in-progress", "completed"]
  },

  columns: {
    todo: {
      id: "todo",
      title: "To Do",
      cardIds: ["card-1", "card-2"]
    },

    "in-progress": {
      id: "in-progress",
      title: "In Progress",
      cardIds: ["card-3"]
    },

    completed: {
      id: "completed",
      title: "Completed",
      cardIds: []
    }
  },

  cards: {
    "card-1": {
      id: "card-1",
      title: "Learn React Hooks",
      description: "Revise useState and useEffect",
      priority: "high"
    },

    "card-2": {
      id: "card-2",
      title: "Practice DSA",
      description: "Solve sliding window problems",
      priority: "medium"
    },

    "card-3": {
      id: "card-3",
      title: "Revise TypeScript",
      description: "Revise generics and utility types",
      priority: "low"
    }
  }
};
