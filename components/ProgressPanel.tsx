"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  RadialBarChart, RadialBar, ResponsiveContainer,
  BarChart, Bar, XAxis, Tooltip,
} from "recharts";
import type { Todo, Category } from "@/lib/types";
import { CATEGORY_LABEL } from "@/lib/constants";

interface Props { todos: Todo[] }

const catColors: Record<Category, string> = {
  work:    "#8b5cf6",
  private: "#ec4899",
  other:   "#22c55e",
};

export default function ProgressPanel({ todos }: Props) {
  const total     = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const rate      = total === 0 ? 0 : Math.round((completed / total) * 100);

  const radialData = [{ name: "完了率", value: rate, fill: "#16a34a" }];

  const catData = useMemo(() => {
    const cats: Category[] = ["work", "private", "other"];
    return cats.map(c => ({
      name:  CATEGORY_LABEL[c],
      全体: todos.filter(t => t.category === c).length,
      完了: todos.filter(t => t.category === c && t.completed).length,
      fill: catColors[c],
    }));
  }, [todos]);

  if (total === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-5 grid grid-cols-1 sm:grid-cols-2 gap-6"
    >
      {/* 完了率リング */}
      <div className="flex flex-col items-center justify-center gap-2">
        <h3 className="text-xs font-semibold text-green-600 uppercase tracking-wider">完了率</h3>
        <div className="relative h-36 w-36">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="65%"
              outerRadius="100%"
              data={radialData}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar
                dataKey="value"
                cornerRadius={8}
                background={{ fill: "#dcfce7" }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              key={rate}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-3xl font-bold text-green-700"
            >
              {rate}
            </motion.span>
            <span className="text-xs text-green-500 -mt-0.5">%</span>
          </div>
        </div>
        <p className="text-xs text-green-500">
          {completed} / {total} タスク完了
        </p>
      </div>

      {/* カテゴリ別バーチャート */}
      <div className="flex flex-col gap-2">
        <h3 className="text-xs font-semibold text-green-600 uppercase tracking-wider">カテゴリ別</h3>
        <div className="flex-1" style={{ minHeight: 120 }}>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={catData} barGap={2} barSize={14}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "#4ade80" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "#fff",
                  border: "1px solid #bbf7d0",
                  borderRadius: 10,
                  fontSize: 12,
                }}
                cursor={{ fill: "#f0fdf4" }}
              />
              <Bar dataKey="全体" radius={[4, 4, 0, 0]} fill="#bbf7d0" />
              <Bar dataKey="完了" radius={[4, 4, 0, 0]} fill="#16a34a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-3 text-xs text-green-500 justify-center">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-green-200 inline-block" />全体
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-green-600 inline-block" />完了
          </span>
        </div>
      </div>
    </motion.div>
  );
}
