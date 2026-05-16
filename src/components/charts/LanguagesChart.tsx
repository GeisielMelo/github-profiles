"use client";

import { useMemo } from "react";
import { Doughnut } from "react-chartjs-2";
import "chart.js/auto";
import type { GitHubRepo } from "@/lib/github/types";

const PALETTE = [
  "#1f6feb", "#2da44e", "#bf8700", "#cf222e", "#8250df",
  "#0969da", "#1a7f37", "#9a6700", "#a40e26", "#6639ba",
];

export function LanguagesChart({ repos }: { repos: GitHubRepo[] }) {
  const chart = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      const lang = r.language ?? "Other";
      counts.set(lang, (counts.get(lang) ?? 0) + 1);
    }
    const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
    return {
      labels: entries.map(([k]) => k),
      datasets: [
        {
          data: entries.map(([, v]) => v),
          backgroundColor: PALETTE,
          borderColor: "transparent",
          borderWidth: 0,
        },
      ],
    };
  }, [repos]);

  if (repos.length === 0) {
    return <p className="text-fg-muted text-sm">No repositories to analyze.</p>;
  }

  return (
    <div role="img" aria-label="Most used languages">
      <Doughnut
        data={chart}
        options={{
          plugins: {
            legend: {
              position: "bottom",
              labels: { color: "rgb(125 134 144)", font: { size: 11 } },
            },
          },
        }}
      />
    </div>
  );
}
