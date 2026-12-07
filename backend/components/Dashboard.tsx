"use client";
import { useMemo, useState } from "react";
import { SectionCard } from "./SectionCard";
import {
  FaFacebook,
  FaGlobe,
  FaGoogle,
  FaInstagram,
  FaLink,
} from "react-icons/fa6";
import Link from "next/link";
import { IconType } from "react-icons";

const PERIOD_OPTIONS = [
  { key: "7d", label: "7D", days: 7 },
  { key: "30d", label: "30D", days: 30 },
  { key: "90d", label: "90D", days: 90 },
];

const toIsoDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const fromToday = (daysBack: number) => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - daysBack);
  return toIsoDate(date);
};

const buildTrafficSeries = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return Array.from({ length: 180 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (179 - index));

    const visits = Math.max(
      120,
      Math.round(
        300 + Math.sin(index / 5) * 95 + (index % 9) * 16 + (index % 4) * 12,
      ),
    );

    const enquiries = Math.max(
      4,
      Math.round(visits * (0.018 + (index % 5) * 0.0025)),
    );

    return {
      date: toIsoDate(date),
      visits,
      enquiries,
    };
  });
};

// const buildLinePoints = (data, key, width, height, padding, maxValue) => {
//   if (!data.length) return "";
//   const xStep = (width - padding * 2) / Math.max(data.length - 1, 1);
//   const yRange = height - padding * 2;

//   return data
//     .map((item, index) => {
//       const x = padding + index * xStep;
//       const y = height - padding - (item[key] / maxValue) * yRange;
//       return `${x},${y}`;
//     })
//     .join(" ");
// };



// const buildLineCoordinates = (data, key, width, height, padding, maxValue) => {
//   if (!data.length) return [];
//   const xStep = (width - padding * 2) / Math.max(data.length - 1, 1);
//   const yRange = height - padding * 2;

//   return data.map((item, index) => ({
//     date: item.date,
//     value: Number(item[key]) || 0,
//     x: padding + index * xStep,
//     y: height - padding - ((Number(item[key]) || 0) / maxValue) * yRange,
//   }));
// };

// const formatShortDate = (isoDate) =>
//   new Date(isoDate).toLocaleDateString("en-IN", {
//     day: "numeric",
//     month: "short",
//   });

const SOURCE_ICONS: Record<string, IconType> = {
  direct: FaGlobe,
  google: FaGoogle,
  facebook: FaFacebook,
  instagram: FaInstagram,
  other: FaLink,
};

const normalizeSourceKey = (name = "") => {
  const normalized = name.trim().toLowerCase();
  if (normalized.includes("google")) return "google";
  if (normalized.includes("facebook")) return "facebook";
  if (normalized.includes("instagram")) return "instagram";
  if (normalized.includes("direct")) return "direct";
  return "other";
};

const DEFAULT_SOURCE_ORDER = [
  { key: "google", name: "Google" },
  { key: "direct", name: "Direct" },
  { key: "instagram", name: "Instagram" },
  { key: "facebook", name: "Facebook" },
  { key: "other", name: "Other" },
];

export function Dashboard({
  productStats,
  analytics,
}: {
  productStats: {
    totalProducts: number;
    totalQueries: number;
    totalBlogs: number;
    liveProducts: number;
  };
  analytics: object;
}) {
  const fullSeries = useMemo(() => buildTrafficSeries(), []);
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const [fromDate, setFromDate] = useState(fromToday(30));
  const [toDate, setToDate] = useState(fromToday(0));
  const [hoveredPointIndex, setHoveredPointIndex] = useState(null);

  // const applyPeriod = (periodKey) => {
  //   const period = PERIOD_OPTIONS.find((item) => item.key === periodKey);
  //   if (!period) return;
  //   setSelectedPeriod(periodKey);
  //   setFromDate(fromToday(period.days));
  //   setToDate(fromToday(0));
  // };

  // const filteredSeries = useMemo(() => {
  //   const filtered = fullSeries.filter(
  //     (entry) => entry.date >= fromDate && entry.date <= toDate,
  //   );
  //   return filtered.length ? filtered : fullSeries.slice(-30);
  // }, [fullSeries, fromDate, toDate]);

  // const totalVisits = filteredSeries.reduce(
  //   (sum, point) => sum + point.visits,
  //   0,
  // );

  // const sourceData = useMemo(() => {
  //   const items = Array.isArray(analytics?.topSources)
  //     ? analytics.topSources
  //     : [];
  //   const fallbackValues: {
  //     google: number;
  //     direct: number;
  //     instagram: number;
  //     facebook: number;
  //     other: number;
  //   } = {
  //     google: Math.round(totalVisits * 0.35),
  //     direct: Math.round(totalVisits * 0.35),
  //     instagram: Math.round(totalVisits * 0.15),
  //     facebook: Math.round(totalVisits * 0.1),
  //     other: Math.max(1, Math.round(totalVisits * 0.05)),
  //   };

  //   if (items.length > 0) {
  //     const mergedSources = new Map(
  //       DEFAULT_SOURCE_ORDER.map((item) => [
  //         item.key,
  //         {
  //           name: item.name,
  //           value: 0,
  //           Icon: SOURCE_ICONS[item.key] || FaLink,
  //         },
  //       ]),
  //     );

  //     items.forEach((item) => {
  //       const sourceKey = normalizeSourceKey(item.name);
  //       const existing = mergedSources.get(sourceKey);

  //       mergedSources.set(sourceKey, {
  //         name: existing?.name || item.name || "Other",
  //         value: (existing?.value || 0) + (Number(item.value) || 0),
  //         Icon: SOURCE_ICONS[sourceKey] || FaLink,
  //       });
  //     });

  //     return Array.from(mergedSources.values());
  //   }

  //   return DEFAULT_SOURCE_ORDER.map((item) => ({
  //     name: item.name,
  //     value: fallbackValues[item.key] || 0,
  //     Icon: SOURCE_ICONS[item.key] || FaLink,
  //   }));
  // }, [analytics?.topSources, totalVisits]);
  // const maxSourceValue = Math.max(...sourceData.map((item) => item.value), 1);

  // const chartWidth = 820;
  // const chartHeight = 260;
  // const chartPadding = 30;
  // const chartInnerHeight = chartHeight - chartPadding * 2;
  // const yGridLines = Array.from({ length: 5 }, (_item, index) => {
  //   const y = chartPadding + (chartInnerHeight / 4) * index;
  //   return Math.round(y * 100) / 100;
  // });
  // const maxChartValue = Math.max(
  //   ...filteredSeries.map((item) => item.visits),
  //   1,
  // );
  // const yAxisTicks = yGridLines.map((yValue, index) => ({
  //   y: yValue,
  //   value: Math.round(
  //     maxChartValue *
  //       ((yGridLines.length - 1 - index) / (yGridLines.length - 1)),
  //   ),
  // }));
  // const visitsCoordinates = buildLineCoordinates(
  //   filteredSeries,
  //   "visits",
  //   chartWidth,
  //   chartHeight,
  //   chartPadding,
  //   maxChartValue,
  // );

  // const visitsPoints = buildLinePoints(
  //   filteredSeries,
  //   "visits",
  //   chartWidth,
  //   chartHeight,
  //   chartPadding,
  //   maxChartValue,
  // );
  // const hoveredPoint =
  //   hoveredPointIndex === null ? null : visitsCoordinates[hoveredPointIndex];

  // const xTickStep = Math.max(1, Math.ceil(filteredSeries.length / 6));
  // const xAxisTicks = visitsCoordinates.filter(
  //   (_point, index) =>
  //     index % xTickStep === 0 || index === visitsCoordinates.length - 1,
  // );

  return (
    <div className="admindash-shell">
      <section className="admindash-kpi-grid">
        <Link href="/products" className="admindash-kpi">
          <p>Total products</p>
          <strong>{productStats.totalProducts}</strong>
        </Link>
        <Link href="/products" className="admindash-kpi">
          <p>Active products</p>
          <strong>{productStats.liveProducts}</strong>
        </Link>
        <Link href="/queries" className="admindash-kpi">
          <p>Queries</p>
          <strong>{productStats.totalQueries}</strong>
        </Link>
        <Link href="blogs" className="admindash-kpi">
          <p>Blogs</p>
          <strong>{productStats.totalBlogs}</strong>
        </Link>
      </section>

      {/* <SectionCard
        title="Analytics Period"
        description="Choose date range for website traffic reporting"
      >
        <div className="admindash-period-row">
          <div className="admindash-period-tabs">
            {PERIOD_OPTIONS.map((option) => (
              <button
                key={option.key}
                className={`admindash-period-tab ${selectedPeriod === option.key ? "is-active" : ""}`}
                onClick={() => applyPeriod(option.key)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="admindash-date-filters">
            <label>
              <span>From</span>
              <input
                max={toDate}
                onChange={(event) => {
                  setSelectedPeriod("custom");
                  setFromDate(event.target.value);
                }}
                type="date"
                value={fromDate}
              />
            </label>
            <label>
              <span>To</span>
              <input
                min={fromDate}
                onChange={(event) => {
                  setSelectedPeriod("custom");
                  setToDate(event.target.value);
                }}
                type="date"
                value={toDate}
              />
            </label>
          </div>
        </div>
      </SectionCard>

      <div className="admindash-graph-grid">
        <SectionCard title="Website Traffic Trend">
          <div className="admindash-line-wrap">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              aria-label="Website traffic graph"
            >
              {yGridLines.map((yValue, index) => (
                <line
                  className={`admindash-grid-line ${index === yGridLines.length - 1 ? "is-baseline" : ""}`}
                  key={`grid-${yValue}`}
                  x1={chartPadding}
                  x2={chartWidth - chartPadding}
                  y1={yValue}
                  y2={yValue}
                />
              ))}
              <line
                className="admindash-axis-line admindash-axis-line--x"
                x1={chartPadding}
                x2={chartWidth - chartPadding}
                y1={chartHeight - chartPadding}
                y2={chartHeight - chartPadding}
              />
              <line
                className="admindash-axis-line admindash-axis-line--y"
                x1={chartPadding}
                x2={chartPadding}
                y1={chartPadding}
                y2={chartHeight - chartPadding}
              />
              {yAxisTicks.map((tick) => (
                <text
                  className="admindash-axis-tick"
                  key={`tick-${tick.y}`}
                  textAnchor="end"
                  x={chartPadding - 8}
                  y={tick.y + 4}
                >
                  {tick.value}
                </text>
              ))}
              <text
                className="admindash-axis-label admindash-axis-label--y"
                x="14"
                y={chartHeight / 2}
              >
                Visits
              </text>
              {xAxisTicks.map((tick, index) => (
                <text
                  className="admindash-axis-tick admindash-axis-tick--x"
                  key={`x-tick-${tick.date}-${index}`}
                  textAnchor={
                    index === 0
                      ? "start"
                      : index === xAxisTicks.length - 1
                        ? "end"
                        : "middle"
                  }
                  x={tick.x}
                  y={chartHeight - 8}
                >
                  {formatShortDate(tick.date)}
                </text>
              ))}
              {hoveredPoint ? (
                <line
                  className="admindash-hover-guide"
                  x1={hoveredPoint.x}
                  x2={hoveredPoint.x}
                  y1={chartPadding}
                  y2={chartHeight - chartPadding}
                />
              ) : null}
              <polyline
                className="admindash-line admindash-line--visits"
                fill="none"
                points={visitsPoints}
              />
              {visitsCoordinates.map((point, index) => (
                <circle
                  className={`admindash-line-point ${hoveredPointIndex === index ? "is-active" : ""}`}
                  cx={point.x}
                  cy={point.y}
                  key={`${point.date}-${index}`}
                  onBlur={() => setHoveredPointIndex(null)}
                  onFocus={() => setHoveredPointIndex(index)}
                  onMouseEnter={() => setHoveredPointIndex(index)}
                  onMouseLeave={() => setHoveredPointIndex(null)}
                  r={hoveredPointIndex === index ? 4.5 : 3}
                  tabIndex={0}
                >
                  <title>{`${formatShortDate(point.date)} - ${point.value} visits`}</title>
                </circle>
              ))}
            </svg>
            <div className="admindash-line-legend">
              <span>
                <i className="admindash-dot admindash-dot--visits" />
                Visits
              </span>
            </div>
            <p className="admindash-axis-label-x">Date</p>
            <p className="admindash-hover-readout">
              {hoveredPoint
                ? `${formatShortDate(hoveredPoint.date)} - ${hoveredPoint.value} visits`
                : "Hover over points to check daily traffic"}
            </p>
            <p className="admindash-total-visits">
              Total visits: <strong>{totalVisits}</strong>
            </p>
          </div>
        </SectionCard>

        <SectionCard
          title="Traffic Sources"
          description="Top channels driving visitors to the website"
        >
          <div className="admindash-source-list">
            {sourceData.map((item) => (
              <div className="admindash-source-row" key={item.name}>
                <p>
                  <item.Icon />
                  <span>{item.name}</span>
                </p>
                <div className="admindash-source-bar">
                  <span
                    className="admindash-source-fill"
                    style={{
                      width: `${Math.round((item.value / maxSourceValue) * 100)}%`,
                    }}
                  />
                </div>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </SectionCard>
      </div> */}
    </div>
  );
}
