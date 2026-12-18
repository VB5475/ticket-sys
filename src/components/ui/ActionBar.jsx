import { Save, XCircle } from "lucide-react";
import "./ActionBar.css";

export default function ActionBar({ onSave, onCancel, saveLabel = "Save", cancelLabel = "Cancel", extraButtons = [] }) {
  return (
    <footer className="action-bar">
      <div className="action-bar__inner">
        {extraButtons.map((btn) => {
          const Icon = btn.Icon;
          return (
            <button
              key={btn.key}
              type="button"
              className={`action-btn action-btn--${btn.variant || "secondary"}`}
              onClick={btn.onClick}
              disabled={btn.disabled}
            >
              {Icon ? <Icon size={13} strokeWidth={2} /> : null}
              <span>{btn.label}</span>
            </button>
          );
        })}
        {onSave ? (
          <button type="button" className="action-btn action-btn--save" onClick={onSave}>
            <Save size={13} strokeWidth={2} />
            <span>{saveLabel}</span>
          </button>
        ) : null}
        {onCancel ? (
          <button type="button" className="action-btn action-btn--cancel" onClick={onCancel}>
            <XCircle size={13} strokeWidth={2} />
            <span>{cancelLabel}</span>
          </button>
        ) : null}
      </div>
    </footer>
  );
}
