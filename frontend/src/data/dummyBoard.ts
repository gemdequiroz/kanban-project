import type { BoardState } from "@/lib/boardTypes";

export const dummyBoard: BoardState = {
  columns: [
    { id: "col-1", title: "Backlog", cardIds: ["card-1", "card-2"] },
    { id: "col-2", title: "To Do", cardIds: ["card-3"] },
    { id: "col-3", title: "In Progress", cardIds: ["card-4", "card-5"] },
    { id: "col-4", title: "Review", cardIds: [] },
    { id: "col-5", title: "Done", cardIds: ["card-6"] },
  ],
  cards: {
    "card-1": {
      id: "card-1",
      title: "Research competitors",
      details: "Review top apps in the project management space",
    },
    "card-2": {
      id: "card-2",
      title: "Draft user stories",
      details: "Capture MVP scope for the kanban board",
    },
    "card-3": {
      id: "card-3",
      title: "Set up design tokens",
      details: "Apply brand colors across the UI",
    },
    "card-4": {
      id: "card-4",
      title: "Build drag and drop",
      details: "Move cards between the five fixed columns",
    },
    "card-5": {
      id: "card-5",
      title: "Write unit tests",
      details: "Cover reducer logic and key components",
    },
    "card-6": {
      id: "card-6",
      title: "Ship MVP",
      details: "Polish UI and verify Playwright flows",
    },
  },
};
