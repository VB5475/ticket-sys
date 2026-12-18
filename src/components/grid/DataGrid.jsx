import { useMemo, useState } from "react";
import "./DataGrid.css";

export function StatusBadge({ value }) {
  const tone =
    value === "Closed" || value === "Yes" || value === "Active"
      ? "success"
      : value === "Pending Allocation" || value === "Sent Back" || value === "Medium"
        ? "warning"
        : value === "High" || value === "Critical" || value === "No"
          ? "danger"
          : value === "Allocated" || value === "In Progress"
            ? "info"
            : "neutral";
  return <span className={`ng-badge ng-badge--${tone}`}>{value}</span>;
}

export default function DataGrid({
  columns,
  data,
  emptyMessage = "No records found.",
  pageSize = 10,
  onPageSizeChange,
}) {
  const [page, setPage] = useState(1);
  const total = data.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * pageSize;
  const rows = useMemo(() => data.slice(start, start + pageSize), [data, start, pageSize]);

  return (
    <div className="ng-wrap">
      <div className="ng-scroll">
        <table className="ng-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} className={col.action ? "ng-col--action" : ""} style={{ width: col.width }}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="ng-empty">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr key={row.id ?? idx}>
                  {columns.map((col) => (
                    <td key={col.key}>{col.render ? col.render(row, start + idx) : row[col.key]}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="ng-bottom-panel">
        <span className="ng-pagination-info">
          Showing <strong>{total === 0 ? 0 : start + 1}</strong> to <strong>{Math.min(start + pageSize, total)}</strong> of{" "}
          <strong>{total}</strong>
        </span>
        <div className="ng-pagination">
          <button type="button" className="ng-page-btn" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>
            Prev
          </button>
          <button type="button" className="ng-page-btn ng-page-btn--active">
            {safePage}
          </button>
          <button
            type="button"
            className="ng-page-btn"
            disabled={safePage >= pageCount}
            onClick={() => setPage(safePage + 1)}
          >
            Next
          </button>
          {onPageSizeChange ? null : null}
        </div>
      </div>
    </div>
  );
}
