"use client";

import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { ScrollableChartContainer } from "./ScrollableChartContainer";

interface TopicAccuracyChartProps {
  data: Record<string, { topicName: string; correct: number; total: number }>;
}

interface CustomTickProps {
  x?: number;
  y?: number;
  payload?: { value: string };
}

function wrapLabel(label: string, maxChars = 16): string[] {
  const clean = label.replace(/^HSK\s+\d+[–-]\d+\s*·\s*/i, "").trim();
  const words = clean.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  if (lines.length > 2) {
    return [lines[0], `${lines[1].slice(0, Math.max(1, maxChars - 1))}…`];
  }
  return lines;
}

const HorizontalWrappedTick: React.FC<CustomTickProps> = ({ x = 0, y = 0, payload }) => {
  const lines = wrapLabel(payload?.value ?? "");
  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={12} textAnchor="middle" fill="#636E72" fontSize={11} fontWeight={500}>
        {lines.map((line, index) => (
          <tspan key={index} x={0} dy={index === 0 ? 12 : 14}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
};

export const TopicAccuracyChart: React.FC<TopicAccuracyChartProps> = ({ data }) => {
  const chartData = Object.keys(data).map((topicId) => {
    const item = data[topicId];
    const pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
    return {
      name: item.topicName,
      accuracy: pct,
      correct: item.correct,
      total: item.total,
    };
  });

  if (chartData.length === 0) {
    return (
      <div className="h-72 flex flex-col items-center justify-center text-charcoal/40 text-sm italic">
        Chưa có thống kê theo chủ đề.
      </div>
    );
  }

  return (
    <ScrollableChartContainer itemCount={chartData.length} heightClassName="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 28 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F0EBE1" />
          <XAxis
            dataKey="name"
            interval={0}
            height={44}
            tick={<HorizontalWrappedTick />}
          />
          <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "#636E72" }} />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const item = payload[0].payload;
                return (
                  <div className="bg-white p-3 rounded-2xl shadow-xl border border-cream-300 text-xs space-y-1">
                    <p className="font-bold text-charcoal">{item.name}</p>
                    <p className="text-mint-dark font-bold text-sm">Tỷ lệ đúng: {item.accuracy}%</p>
                    <p className="text-charcoal/50">
                      Đúng {item.correct}/{item.total} câu
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="accuracy" fill="#FFC94A" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ScrollableChartContainer>
  );
};
