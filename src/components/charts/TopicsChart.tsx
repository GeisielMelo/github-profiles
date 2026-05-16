"use client";

import { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";
import type { GitHubRepo } from "@/lib/github/types";

export function TopicsChart({ repos }: { repos: GitHubRepo[] }) {
  const chart = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      for (const t of r.topics) counts.set(t, (counts.get(t) ?? 0) + 1);
    }
    const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
    return {
      labels: entries.map(([k]) => k),
      datasets: [
        {
          label: "Uses",
          data: entries.map(([, v]) => v),
          backgroundColor: "rgb(31 111 235)",
          borderRadius: 3,
        },
      ],
    };
  }, [repos]);

  if (chart.labels.length === 0) {
    return <p className="text-fg-muted text-sm">No topics used.</p>;
  }

  return (
    <div role="img" aria-label="Most used topics">
      <Bar
        data={chart}
        options={{
          indexAxis: "y",
          plugins: { legend: { display: false } },
          scales: {
            x: {
              ticks: { color: "rgb(125 134 144)" },
              grid: { color: "rgb(125 134 144 / 0.1)" },
            },
            y: { ticks: { color: "rgb(125 134 144)" }, grid: { display: false } },
          },
        }}
      />
    </div>
  );
}
