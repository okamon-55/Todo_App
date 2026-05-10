"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Plus, Calendar, Tag, AlertCircle } from "lucide-react";
import type { Todo, Priority, Category } from "@/lib/types";
import { PRIORITY_LABEL, CATEGORY_LABEL } from "@/lib/constants";

interface Props {
  onAdd: (todo: Omit<Todo, "id" | "createdAt" | "completed">) => void;
}

export default function TodoForm({ onAdd }: Props) {
  const [text,     setText]     = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [category, setCategory] = useState<Category>("work");
  const [dueDate,  setDueDate]  = useState("");
  const [shake,    setShake]    = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      inputRef.current?.focus();
      return;
    }
    onAdd({ text: trimmed, priority, category, dueDate: dueDate || null });
    setText("");
    setDueDate("");
    inputRef.current?.focus();
  };

  const priorities: Priority[]  = ["high", "medium", "low"];
  const categories: Category[] = ["work", "private", "other"];

  const priorityActive = {
    high:   "bg-red-500 text-white shadow-sm",
    medium: "bg-amber-500 text-white shadow-sm",
    low:    "bg-sky-500 text-white shadow-sm",
  };
  const priorityInactive = "bg-white border border-green-200 text-green-600 hover:bg-green-50";

  const categoryActive = {
    work:    "bg-violet-500 text-white shadow-sm",
    private: "bg-pink-500 text-white shadow-sm",
    other:   "bg-green-500 text-white shadow-sm",
  };
  const categoryInactive = "bg-white border border-green-200 text-green-600 hover:bg-green-50";

  return (
    <div className="space-y-4">
      {/* テキスト入力 */}
      <motion.div
        animate={shake ? { x: [0, -8, 8, -6, 6, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && submit()}
            placeholder="タスクを入力してください…"
            className="input-field flex-1"
            maxLength={120}
          />
          <motion.button
            onClick={submit}
            whileTap={{ scale: 0.93 }}
            whileHover={{ scale: 1.04 }}
            className="btn-primary flex items-center gap-1.5 shrink-0"
          >
            <Plus className="h-4 w-4" />
            追加
          </motion.button>
        </div>
      </motion.div>

      <div className="flex flex-wrap gap-4">
        {/* 優先度 */}
        <div className="flex-1 min-w-[160px]">
          <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-green-600">
            <AlertCircle className="h-3.5 w-3.5" />優先度
          </label>
          <div className="flex gap-1.5">
            {priorities.map(p => (
              <button
                key={p}
                onClick={() => setPriority(p)}
                className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition-all duration-150 ${
                  priority === p ? priorityActive[p] : priorityInactive
                }`}
              >
                {PRIORITY_LABEL[p]}
              </button>
            ))}
          </div>
        </div>

        {/* カテゴリ */}
        <div className="flex-1 min-w-[220px]">
          <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-green-600">
            <Tag className="h-3.5 w-3.5" />カテゴリ
          </label>
          <div className="flex gap-1.5">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition-all duration-150 ${
                  category === c ? categoryActive[c] : categoryInactive
                }`}
              >
                {CATEGORY_LABEL[c]}
              </button>
            ))}
          </div>
        </div>

        {/* 締め切り */}
        <div className="flex-1 min-w-[160px]">
          <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-green-600">
            <Calendar className="h-3.5 w-3.5" />締め切り日
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="input-field text-sm"
          />
        </div>
      </div>
    </div>
  );
}
