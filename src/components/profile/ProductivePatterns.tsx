import type { ContributionCalendar } from "@/lib/github/types";
import { GlassCard } from "@/components/ui/GlassCard";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function ProductivePatterns({ calendar }: { calendar: ContributionCalendar }) {
  const totals = new Array(7).fill(0);
  for (const week of calendar.weeks) {
    for (const day of week.contributionDays) {
      totals[day.weekday] += day.contributionCount;
    }
  }
  const max = Math.max(...totals, 1);
  const peakIndex = totals.indexOf(Math.max(...totals));

  return (
    <GlassCard className="h-full p-6">
      <h2 className="text-base font-semibold">Productive days</h2>
      <p className="text-fg-muted mt-1 text-sm">
        Most active on <strong className="text-fg">{WEEKDAYS[peakIndex]}</strong>
      </p>
      <ul className="mt-5 space-y-2">
        {totals.map((value, i) => {
          const pct = (value / max) * 100;
          return (
            <li key={i} className="flex items-center gap-3 text-sm">
              <span className="text-fg-muted font-mono w-10 shrink-0 text-xs">{WEEKDAYS[i]}</span>
              <div className="bg-surface-2 relative h-2 flex-1 overflow-hidden rounded-sm">
                <div
                  className="bg-accent absolute inset-y-0 left-0 rounded-sm"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-fg-muted w-12 shrink-0 text-right font-mono text-xs tabular-nums">
                {value}
              </span>
            </li>
          );
        })}
      </ul>
    </GlassCard>
  );
}
