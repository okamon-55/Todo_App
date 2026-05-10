"use client";

import { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ListTodo } from "lucide-react";
import type { Todo, FilterState } from "@/lib/types";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";
import FilterBar from "./FilterBar";
import ProgressPanel from "./ProgressPanel";

const STORAGE_KEY = "greentodo_v1";

export default function TodoApp() {
  const [todos, setTodos]     = useState<Todo[]>([]);
  const [filter, setFilter]   = useState<FilterState>({ category: "all", priority: "all", status: "all" });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setTodos(JSON.parse(saved));
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, mounted]);

  const addTodo = (todo: Omit<Todo, "id" | "createdAt" | "completed">) => {
    setTodos(prev => [
      { ...todo, id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36), createdAt: new Date().toISOString(), completed: false },
      ...prev,
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const filtered = useMemo(() => todos.filter(t => {
    if (filter.category !== "all" && t.category !== filter.category) return false;
    if (filter.priority !== "all" && t.priority !== filter.priority) return false;
    if (filter.status === "active"    && t.completed)  return false;
    if (filter.status === "completed" && !t.completed) return false;
    return true;
  }), [todos, filter]);

  const completedCount = todos.filter(t => t.completed).length;
  const total = todos.length;

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-green-100">
      {/* ヘッダー */}
      <header className="sticky top-0 z-30 glass border-b border-green-100 shadow-sm">
        <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-600 shadow-sm">
              <CheckCircle2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-green-900 leading-none">GreenTodo</h1>
              <p className="text-xs text-green-500 mt-0.5">タスク管理アプリ</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-green-700">
            <ListTodo className="h-4 w-4" />
            <span className="font-semibold">{completedCount}</span>
            <span className="text-green-400">/</span>
            <span>{total}</span>
            <span className="text-green-500">完了</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6 space-y-5">
        {/* 進捗パネル */}
        <ProgressPanel todos={todos} />

        {/* 追加フォーム */}
        <section className="card p-5">
          <h2 className="mb-4 text-sm font-semibold text-green-700 uppercase tracking-wider">
            タスクを追加
          </h2>
          <TodoForm onAdd={addTodo} />
        </section>

        {/* フィルター */}
        <FilterBar filter={filter} onChange={setFilter} />

        {/* タスクリスト */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-green-700 uppercase tracking-wider">
              タスク一覧
            </h2>
            <span className="text-xs text-green-500">{filtered.length} 件</span>
          </div>

          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-10 text-center text-green-400"
            >
              <CheckCircle2 className="mx-auto mb-3 h-10 w-10 opacity-40" />
              <p className="text-sm">
                {todos.length === 0 ? "タスクを追加してみましょう！" : "条件に一致するタスクがありません"}
              </p>
            </motion.div>
          ) : (
            <ul className="space-y-2.5">
              <AnimatePresence initial={false}>
                {filtered.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                  />
                ))}
              </AnimatePresence>
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
