import { useState, type ReactNode } from "react";
import { Search, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { Button } from "@/Components/UI/button";
import { Badge } from "@/Components/UI/badge";
import type { OrderStatus } from "@/helpers/types";
export function AdminHeading({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="admin-page-heading">
      <div>
        <p className="eyebrow">PLAYNEST WORKSPACE</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="admin-heading-actions">{children}</div>
    </div>
  );
}
export function StatusBadge({ status }: { status: OrderStatus | string }) {
  return (
    <Badge
      tone={
        /delivered|paid|active|received/i.test(status)
          ? "success"
          : /cancel|returned|failed|blocked/i.test(status)
            ? "danger"
            : /pending|low|return requested|draft/i.test(status)
              ? "warning"
              : "purple"
      }
    >
      {status}
    </Badge>
  );
}
export function MetricCard({
  label,
  value,
  sub,
  icon,
}: {
  label: string;
  value: string | number;
  sub: string;
  icon?: ReactNode;
}) {
  return (
    <article className="metric-card">
      <div>
        <span>{label}</span>
        {icon}
      </div>
      <strong>{value}</strong>
      <small>{sub}</small>
    </article>
  );
}
export interface Column<T> {
  key: string;
  label: string;
  render: (row: T) => ReactNode;
}
export function DataTable<T extends { id: string }>({
  rows,
  columns,
  empty = "No records match this selection.",
  pageSize = 6,
}: {
  rows: T[];
  columns: Column<T>[];
  empty?: string;
  pageSize?: number;
}) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(rows.length / pageSize)),
    current = Math.min(page, pages - 1);
  return (
    <div className="data-table">
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(current * pageSize, (current + 1) * pageSize).map((row) => (
              <tr key={row.id}>
                {columns.map((c) => (
                  <td key={c.key} data-label={c.label}>
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={columns.length} className="table-empty">
                  {empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-pagination">
        <span>
          {rows.length
            ? `${current * pageSize + 1}–${Math.min((current + 1) * pageSize, rows.length)} of ${rows.length}`
            : "0 records"}
        </span>
        <div>
          <button
            className="icon-button"
            disabled={current === 0}
            onClick={() => setPage(current - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft size={17} />
          </button>
          <span>
            {current + 1} / {pages}
          </span>
          <button
            className="icon-button"
            disabled={current >= pages - 1}
            onClick={() => setPage(current + 1)}
            aria-label="Next page"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
export function AdminSearch({
  value,
  onChange,
  placeholder = "Search records…",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="admin-search">
      <Search size={17} />
      <span className="sr-only">{placeholder}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  );
}
export function ExportButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="secondary" size="sm" onClick={onClick}>
      <Download size={16} />
      Export CSV
    </Button>
  );
}
export function SalesChart({ compact = false }: { compact?: boolean }) {
  const [period, setPeriod] = useState("week");
  const vals =
    period === "week" ? [60, 92, 78, 136, 111, 165, 186] : [78, 52, 100, 85, 152, 138, 199];
  const points = vals.map((v, i) => `${45 + i * 82},${245 - v}`).join(" ");
  return (
    <div className="panel sales-chart">
      <div className="section-heading">
        <div>
          <h2>Sales performance</h2>
          <small className="muted">
            Illustrative trend · {period === "week" ? "This week" : "Last week"}
          </small>
        </div>
        <label>
          <span className="sr-only">Chart period</span>
          <select value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option value="week">This week</option>
            <option value="last">Last week</option>
          </select>
        </label>
      </div>
      <svg
        viewBox="0 0 580 290"
        role="img"
        aria-label={`Sample sales trend for ${period === "week" ? "this" : "last"} week`}
        className={compact ? "compact-chart" : ""}
      >
        {[60, 110, 160, 210].map((y) => (
          <path key={y} d={`M35 ${y}H560`} stroke="#E9E8EF" />
        ))}
        <polygon points={`45,245 ${points} 537,245`} fill="#EFEBFA" />
        <polyline
          points={points}
          fill="none"
          stroke="#8F78BF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {vals.map((v, i) => (
          <circle key={i} cx={45 + i * 82} cy={245 - v} r="4" fill="#8F78BF" />
        ))}
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
          <text key={day} x={45 + i * 82} y="275" textAnchor="middle" fontSize="13" fill="#7A788B">
            {day}
          </text>
        ))}
      </svg>
    </div>
  );
}
