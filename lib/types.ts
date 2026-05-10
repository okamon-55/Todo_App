export type Priority = "high" | "medium" | "low";
export type Category = "work" | "private" | "other";

export interface Todo {
  id:        string;
  text:      string;
  completed: boolean;
  priority:  Priority;
  category:  Category;
  dueDate:   string | null;   // ISO date string "YYYY-MM-DD"
  createdAt: string;          // ISO datetime string
}

export interface FilterState {
  category: Category | "all";
  priority: Priority | "all";
  status:   "all" | "active" | "completed";
}
