import type { ContributionCalendar, ContributionDay } from "@/lib/github/types";
import { GlassCard } from "@/components/ui/GlassCard";

const CELL = 11;
const GAP = 3;

function levelVar(count: number): string {
  if (count === 0) return "var(--heatmap-0)";
  if (count < 3) return "var(--heatmap-1)";
  if (count < 7) return "var(--heatmap-2)";
  if (count < 15) return "var(--heatmap-3)";
  return "var(--heatmap-4)";
}

function calculateStreaks(weeks: ContributionCalendar["weeks"]): {
  current: number;
  longest: number;
} {
  const days: ContributionDay[] = weeks.flatMap((w) => w.contributionDays);
  let longest = 0;
  let running = 0;
  for (const d of days) {
    if (d.contributionCount > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].contributionCount > 0) current += 1;
    else break;
  }
  return { current, longest };
}

export function ContributionHeatmap({ calendar }: { calendar: ContributionCalendar }) {
  const { weeks, totalContributions } = calendar;
  if (weeks.length === 0) {
    return (
      <GlassCard className="p-6">
        <h2 className="text-lg font-semibold">Contribution activity</h2>
        <p className="text-fg-muted mt-2 text-sm">No contributions in the last year.</p>
      </GlassCard>
    );
  }
  const { current, longest } = calculateStreaks(weeks);
  const width = weeks.length * (CELL + GAP);
  const height = 7 * (CELL + GAP);

  return (
    <GlassCard className="flex h-full flex-col p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold">
          <span className="font-mono tabular-nums">{totalContributions.toLocaleString()}</span>{" "}
          <span className="text-fg-muted font-normal">contributions in the last year</span>
        </h2>
        <div className="text-fg-muted flex gap-4 text-sm">
          <span>
            <strong className="text-fg font-mono tabular-nums">{current}</strong> day streak
          </span>
          <span>
            <strong className="text-fg font-mono tabular-nums">{longest}</strong> longest
          </span>
        </div>
      </div>
      <div className="flex flex-1 items-center overflow-x-auto">
        <svg width={width} height={height} role="img" aria-label="Contribution heatmap">
          {weeks.map((week, wi) =>
            week.contributionDays.map((day, di) => (
              <rect
                key={`${wi}-${di}`}
                x={wi * (CELL + GAP)}
                y={di * (CELL + GAP)}
                width={CELL}
                height={CELL}
                rx={2}
                ry={2}
                fill={levelVar(day.contributionCount)}
              >
                <title>{`${day.contributionCount} contribution${day.contributionCount === 1 ? "" : "s"} on ${day.date}`}</title>
              </rect>
            )),
          )}
        </svg>
      </div>
      <div className="text-fg-subtle mt-3 flex items-center justify-end gap-1.5 text-xs">
        Less
        {[0, 2, 5, 10, 20].map((n) => (
          <span
            key={n}
            className="inline-block h-3 w-3 rounded-sm"
            style={{ background: levelVar(n) }}
          />
        ))}
        More
      </div>
    </GlassCard>
  );
}
