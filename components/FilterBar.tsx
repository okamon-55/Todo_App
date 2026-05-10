"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import type { FilterState } from "@/lib/types";
import { PRIORITY_LABEL, CATEGORY_LABEL } from "@/lib/constants";

interface Props {
  filter:   FilterState;
  onChange: (f: FilterState) => void;
}

type Seg<T extends string> = { value: T; label: string };

function Segments<T extends string>({
  options, value, onChange,
}: {
  options:  Seg<T>[];
  value:    T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex rounded-xl bg-green-100 p-0.5 gap-0.5">
      {options.map(o => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
            value === o.value ? "text-green-900" : "text-green-500 hover:text-green-700"
          }`}
        >
          {value === o.value && (
            <motion.span
              layoutId="seg-bg"
              className="absolute inset-0 rounded-lg bg-white shadow-sm"
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
            />
          )}
          <span className="relative">{o.label}</span>
        </button>
      ))}
    </div>
  );
}

export default function FilterBar({ filter, onChange }: Props) {
  const statusOpts = [
    { value: "all" as const,       label: "すべて" },
    { value: "active" as const,    label: "未完了" },
    { value: "completed" as const, label: "完了済" },
  ];

  const categoryOpts = [
    { value: "all" as const,     label: "全カテゴリ" },
    { value: "work" as const,    label: CATEGORY_LABEL.work },
    { value: "private" as const, label: CATEGORY_LABEL.private },
    { value: "other" as const,   label: CATEGORY_LABEL.other },
  ];

  const priorityOpts = [
    { value: "all" as const,    label: "全優先度" },
    { value: "high" as const,   label: PRIORITY_LABEL.high },
    { value: "medium" as const, label: PRIORITY_LABEL.medium },
    { value: "low" as const,    label: PRIORITY_LABEL.low },
  ];

  const hasFilter =
    filter.category !== "all" || filter.priority !== "all" || filter.status !== "all";

  return (
    <div className="card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-green-600 uppercase tracking-wider">
          <SlidersHorizontal className="h-3.5 w-3.5" />フィルター
        </div>
        {hasFilter && (
          <button
            onClick={() => onChange({ category: "all", priority: "all", status: "all" })}
            className="text-xs text-green-400 hover:text-green-600 transition-colors"
          >
            リセット
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Segments options={statusOpts}   value={filter.status}   onChange={v => onChange({ ...filter, status: v })} />
        <Segments options={categoryOpts} value={filter.category} onChange={v => onChange({ ...filter, category: v })} />
        <Segments options={priorityOpts} value={filter.priority} onChange={v => onChange({ ...filter, priority: v })} />
      </div>
    </div>
  );
}
