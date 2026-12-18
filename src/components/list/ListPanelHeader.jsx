import { Plus } from "lucide-react";
import "./ListPanelHeader.css";

export default function ListPanelHeader({
  icon: Icon,
  title,
  addLabel = "Add New",
  onAdd,
  searchQuery,
  onSearchChange,
  matchCount = 0,
  totalCount = 0,
  pageSize,
  onPageSizeChange,
  children,
}) {
  return (
    <header className="list-panel__header">
      <div className="list-panel__title">
        {Icon ? <Icon size={14} strokeWidth={2} /> : null}
        <span>{title}</span>
      </div>
      <div className="list-panel__toolbar">
        {onAdd ? (
          <button type="button" className="list-panel__add-btn" onClick={onAdd}>
            <Plus size={14} strokeWidth={2.5} />
            {addLabel}
          </button>
        ) : null}
        {onSearchChange ? (
          <>
            <input
              className="list-panel__search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search…"
            />
            <span className="list-panel__count">
              {matchCount} / {totalCount}
            </span>
          </>
        ) : null}
        {children}
        {onPageSizeChange ? (
          <>
            <label className="list-panel__pagesize-label">Rows per page</label>
            <select
              className="list-panel__pagesize-select"
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
            >
              {[10, 20, 50].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </>
        ) : null}
      </div>
    </header>
  );
}
