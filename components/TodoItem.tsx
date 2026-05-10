"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Calendar, CheckCircle2, Circle } from "lucide-react";
import { format, isPast, isToday, parseISO } from "date-fns";
import { ja } from "date-fns/locale";
import type { Todo } from "@/lib/types";
import {
  PRIORITY_LABEL, PRIORITY_COLOR,
  CATEGORY_LABEL, CATEGORY_COLOR, CATEGORY_DOT,
} from "@/lib/constants";

interface Props {
  todo:     Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  const [removing, setRemoving] = useState(false);

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(todo.id), 280);
  };

  const overdue = todo.dueDate && !todo.completed && isPast(parseISO(todo.dueDate)) && !isToday(parseISO(todo.dueDate));
  const dueSoon = todo.dueDate && !todo.completed && isToday(parseISO(todo.dueDate));

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -12, scale: 0.97 }}
      animate={removing
        ? { opacity: 0, x: 60, scale: 0.95 }
        : { opacity: 1, y: 0, scale: 1 }
      }
      exit={{ opacity: 0, x: 60, scale: 0.95 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className={`card p-4 transition-opacity ${todo.completed ? "opacity-60" : ""}`}
    >
      <div className="flex items-start gap-3">
        {/* チェックボタン */}
        <motion.button
          onClick={() => onToggle(todo.id)}
          whileTap={{ scale: 0.85 }}
          className="mt-0.5 shrink-0 text-green-600 hover:text-green-700 transition-colors"
          aria-label={todo.completed ? "未完了に戻す" : "完了にする"}
        >
          <AnimatePresence mode="wait" initial={false}>
            {todo.completed ? (
              <motion.span
                key="checked"
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <CheckCircle2 className="h-6 w-6 text-green-500" />
              </motion.span>
            ) : (
              <motion.span
                key="unchecked"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Circle className="h-6 w-6 text-green-300" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* コンテンツ */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium leading-snug break-words ${
            todo.completed ? "line-through text-green-400" : "text-green-900"
          }`}>
            {todo.text}
          </p>

          {/* バッジ行 */}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className={`chip text-[11px] ${PRIORITY_COLOR[todo.priority]}`}>
              {PRIORITY_LABEL[todo.priority]}
            </span>
            <span className={`chip text-[11px] ${CATEGORY_COLOR[todo.category]}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${CATEGORY_DOT[todo.category]}`} />
              {CATEGORY_LABEL[todo.category]}
            </span>
            {todo.dueDate && (
              <span className={`chip text-[11px] gap-1 ${
                overdue ? "bg-red-100 text-red-700 border border-red-200" :
                dueSoon  ? "bg-amber-100 text-amber-700 border border-amber-200" :
                           "bg-green-50 text-green-600 border border-green-200"
              }`}>
                <Calendar className="h-3 w-3" />
                {overdue && "期限切れ · "}
                {dueSoon  && "今日 · "}
                {format(parseISO(todo.dueDate), "M月d日", { locale: ja })}
              </span>
            )}
          </div>
        </div>

        {/* 削除ボタン */}
        <motion.button
          onClick={handleDelete}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="shrink-0 rounded-lg p-1.5 text-green-300 hover:bg-red-50 hover:text-red-400 transition-colors"
          aria-label="削除"
        >
          <Trash2 className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.li>
  );
}
