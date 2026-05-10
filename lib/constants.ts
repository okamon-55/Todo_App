import type { Priority, Category } from "./types";

export const PRIORITY_LABEL: Record<Priority, string> = {
  high:   "高",
  medium: "中",
  low:    "低",
};

export const PRIORITY_COLOR: Record<Priority, string> = {
  high:   "bg-red-100 text-red-700 border border-red-200",
  medium: "bg-amber-100 text-amber-700 border border-amber-200",
  low:    "bg-sky-100 text-sky-700 border border-sky-200",
};

export const CATEGORY_LABEL: Record<Category, string> = {
  work:    "仕事",
  private: "プライベート",
  other:   "その他",
};

export const CATEGORY_COLOR: Record<Category, string> = {
  work:    "bg-violet-100 text-violet-700 border border-violet-200",
  private: "bg-pink-100 text-pink-700 border border-pink-200",
  other:   "bg-green-100 text-green-700 border border-green-200",
};

export const CATEGORY_DOT: Record<Category, string> = {
  work:    "bg-violet-500",
  private: "bg-pink-500",
  other:   "bg-green-500",
};
