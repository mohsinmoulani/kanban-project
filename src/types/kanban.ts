export type ColumnAccent = "indigo" | "amber" | "cyan" | "orange" | "emerald";

export interface KanbanCardItem {
  id: string;
  title: string;
  details: string;
  assignee: string;
}

export interface KanbanColumnData {
  id: string;
  title: string;
  accent: ColumnAccent;
  cards: KanbanCardItem[];
}

export interface BoardState {
  columns: KanbanColumnData[];
}
