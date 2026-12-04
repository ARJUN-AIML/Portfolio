import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { m } from "motion/react";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  content: string;
}

function parseLocalDate(dateStr: string): Date | null {
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function formatDate(dateStr: string): string {
  const d = parseLocalDate(dateStr);
  if (!d) return dateStr;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const WEEKDAY_LABELS = [
  { name: "Mon", rowIndex: 1 },
  { name: "Wed", rowIndex: 3 },
  { name: "Fri", rowIndex: 5 },
];

function buildCalendarGrid(days: ContributionDay[]) {
  if (days.length === 0) {
    return { weeks: [] as (ContributionDay | null)[][], monthLabels: [] as { name: string; columnIndex: number }[] };
  }

  const firstDate = parseLocalDate(days[0].date);
  const leadingPad = firstDate ? firstDate.getDay() : 0; // 0 = Sun .. 6 = Sat

  const weeks: (ContributionDay | null)[][] = [];
  let currentWeek: (ContributionDay | null)[] = Array.from({ length: leadingPad }, () => null);

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  // Match GitHub's exact month-header placement: inspect the majority/middle day (Wed..Sat, fallback any valid day) of each week
  const monthLabels: { name: string; columnIndex: number }[] = [];
  let lastMonthKey = "";

  weeks.forEach((week, colIdx) => {
    const anchor = week.slice(3).find(Boolean) ?? week.find(Boolean);
    if (!anchor) return;
    const d = parseLocalDate(anchor.date);
    if (!d) return;
    const monthKey = `${d.getFullYear()}-${d.getMonth()}`;
    if (monthKey !== lastMonthKey) {
      lastMonthKey = monthKey;
      monthLabels.push({
        name: d.toLocaleDateString("en-US", { month: "short" }),
        columnIndex: colIdx,
      });
    }
  });

  return { weeks, monthLabels };
}

export function GitHubContributions() {
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalLastYear, setTotalLastYear] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/data/contributions.json", {
          method: "GET",
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setContributions(data.contributions || []);
          setTotalLastYear(data.total?.lastYear || 0);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const { weeks, monthLabels } = useMemo(() => buildCalendarGrid(contributions), [contributions]);

  const getLevelColor = (level: number) => {
    switch (level) {
      case 0:
        return "var(--contrib-0)";
      case 1:
        return "var(--contrib-1)";
      case 2:
        return "var(--contrib-2)";
      case 3:
        return "var(--contrib-3)";
      case 4:
        return "var(--contrib-4)";
      default:
        return "var(--contrib-0)";
    }
  };

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>, day: ContributionDay) => {
    const content =
      day.count === 0
        ? `No contributions on ${formatDate(day.date)}`
        : `${day.count} contribution${day.count !== 1 ? "s" : ""} on ${formatDate(day.date)}`;
    setTooltip({
      visible: true,
      x: e.clientX + 12,
      y: e.clientY - 36,
      content,
    });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    setTooltip((prev) =>
      prev ? { ...prev, x: e.clientX + 12, y: e.clientY - 36 } : null
    );
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  const cellSize = 13;
  const gap = 3;
  const step = cellSize + gap;
  const weekCount = weeks.length || 53;
  const gridWidth = weekCount * cellSize + Math.max(0, weekCount - 1) * gap;
  const gridHeight = 7 * cellSize + 6 * gap;
  const leftOffset = 32;

  const visibleMonths = monthLabels.reduce<{
    labels: { name: string; columnIndex: number }[];
    lastX: number;
  }>(
    (acc, item) => {
      const x = item.columnIndex * step;
      // Avoid clipping the final label past the right edge if it's only 1-2 days wide
      if (x - acc.lastX >= 28 && x <= gridWidth - 20) {
        acc.labels.push(item);
        acc.lastX = x;
      }
      return acc;
    },
    { labels: [], lastX: -28 }
  ).labels;

  return (
    <section id="github-contributions" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="border-[3px] p-4 sm:p-6"
          style={{
            backgroundColor: "var(--neo-card)",
            borderColor: "var(--neo-border)",
            boxShadow: "5px 5px 0px var(--neo-shadow)",
          }}
        >
          <div className="flex flex-wrap justify-between items-center gap-2 mb-6">
            <span
              style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}
              className="text-[11px] uppercase"
            >
              Contributions · @ARJUN-AIML
            </span>
            {!loading && !error && totalLastYear > 0 && (
              <span style={{ fontFamily: "var(--font-mono)" }} className="text-sm font-bold">
                {totalLastYear} last year
              </span>
            )}
          </div>

          {loading && (
            <div className="overflow-x-auto">
              <div className="inline-grid grid-flow-col grid-rows-7 gap-[3px] min-w-max">
                {Array.from({ length: 371 }).map((_, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: cellSize,
                      height: cellSize,
                      backgroundColor: "rgba(128, 128, 128, 0.2)",
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {error && (
            <div
              style={{ fontFamily: "var(--font-mono)" }}
              className="text-sm text-center py-8 opacity-80"
            >
              Live GitHub heatmap unavailable offline — view activity directly at @ARJUN-AIML.
            </div>
          )}

          {!loading && !error && weeks.length > 0 && (
            <>
              <div className="overflow-x-auto pb-2">
                <div className="mx-auto" style={{ width: leftOffset + gridWidth }}>
                  {/* Month Labels Row */}
                  <div style={{ paddingLeft: leftOffset, marginBottom: 6 }}>
                    <div style={{ position: "relative", height: 16, width: gridWidth }}>
                      {visibleMonths.map((item) => (
                        <span
                          key={`${item.name}-${item.columnIndex}`}
                          style={{
                            position: "absolute",
                            left: item.columnIndex * step,
                            top: 0,
                            fontFamily: "var(--font-mono)",
                            fontSize: 11,
                            opacity: 0.72,
                            whiteSpace: "nowrap",
                            lineHeight: "16px",
                          }}
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Weekday Labels + Sunday-to-Saturday Week Columns */}
                  <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: leftOffset - 6,
                        height: gridHeight,
                        gap,
                      }}
                    >
                      {[0, 1, 2, 3, 4, 5, 6].map((row) => {
                        const label = WEEKDAY_LABELS.find((l) => l.rowIndex === row);
                        return (
                          <div
                            key={row}
                            style={{
                              height: cellSize,
                              lineHeight: `${cellSize}px`,
                              fontFamily: "var(--font-mono)",
                              fontSize: 11,
                              opacity: 0.72,
                              textAlign: "right",
                            }}
                          >
                            {label ? label.name : ""}
                          </div>
                        );
                      })}
                    </div>

                    <div style={{ display: "flex", gap }}>
                      {weeks.map((week, wIdx) => (
                        <div
                          key={wIdx}
                          style={{ display: "flex", flexDirection: "column", gap }}
                        >
                          {week.map((day, dIdx) =>
                            day ? (
                              <div
                                key={day.date}
                                style={{
                                  backgroundColor: getLevelColor(day.level),
                                  width: cellSize,
                                  height: cellSize,
                                }}
                                className="transition-[transform,background-color] duration-150 ease-out hover:scale-125"
                                onMouseEnter={(e) => handleMouseEnter(e, day)}
                                onMouseMove={handleMouseMove}
                                onMouseLeave={handleMouseLeave}
                              />
                            ) : (
                              <div
                                key={`empty-${wIdx}-${dIdx}`}
                                style={{ width: cellSize, height: cellSize }}
                              />
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 mt-6">
                <span
                  style={{ fontFamily: "var(--font-mono)" }}
                  className="text-[11px] opacity-65"
                >
                  Less
                </span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <div
                    key={lvl}
                    className="w-3 h-3 transition-colors duration-200"
                    style={{ backgroundColor: getLevelColor(lvl) }}
                  />
                ))}
                <span
                  style={{ fontFamily: "var(--font-mono)" }}
                  className="text-[11px] opacity-65"
                >
                  More
                </span>
              </div>
            </>
          )}
        </m.div>

        <m.div
          className="flex justify-center mt-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <m.a
            href="https://github.com/ARJUN-AIML"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-mono)",
              borderColor: "var(--neo-border)",
              boxShadow: "3px 3px 0px var(--neo-shadow)",
            }}
            className="px-6 py-3 border-[2px] bg-transparent text-sm uppercase tracking-wide"
            whileHover={{
              y: -2,
              boxShadow: "5px 5px 0px var(--neo-shadow)",
              transition: { type: "spring", stiffness: 360, damping: 24 },
            }}
          >
            View GitHub →
          </m.a>
        </m.div>
      </div>

      {tooltip?.visible && (
        <div
          style={{
            position: "fixed",
            left: tooltip.x,
            top: tooltip.y,
            backgroundColor: "#1A1A1A",
            color: "#F5F0E8",
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            padding: "6px 10px",
            borderRadius: 0,
            pointerEvents: "none",
            zIndex: 99999,
            whiteSpace: "nowrap",
          }}
        >
          {tooltip.content}
        </div>
      )}
    </section>
  );
}
