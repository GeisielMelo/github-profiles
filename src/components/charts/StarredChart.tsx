"use client";

import { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";
import type { GitHubRepo } from "@/lib/github/types";

export function StarredChart({ repos }: { repos: GitHubRepo[] }) {
  const chart = useMemo(() => {
    const top = repos
      .filter((r) => r.stargazers_count > 0)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 8);
    return {
      labels: top.map((r) => r.name),
      datasets: [
        {
          label: "Stars",
          data: top.map((r) => r.stargazers_count),
          backgroundColor: "rgb(45 164 78)",
          borderRadius: 3,
        },
      ],
    };
  }, [repos]);

  if (chart.labels.length === 0) {
    return <p className="text-fg-muted text-sm">No starred repositories.</p>;
  }

  return (
    <div role="img" aria-label="Stars per repository">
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
