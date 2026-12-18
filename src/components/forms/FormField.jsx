import "./FormField.css";

export default function FormField({
  label,
  required = false,
  error,
  children,
  wide = false,
}) {
  return (
    <div className={`mf-form-row${wide ? " mf-form-row--wide" : ""}`}>
      <label className="mf-form-label">
        {label}
        {required ? <span className="mf-form-label__req"> *</span> : null}
      </label>
      <div className="mf-form-control">{children}</div>
      {error ? <div className="mf-form-error">{error}</div> : null}
    </div>
  );
}

export function TextInput({ error, locked, className = "", ...props }) {
  return (
    <input
      className={`mf-form-input${locked ? " mf-form-input--locked" : ""}${error ? " mf-form-input--error" : ""} ${className}`.trim()}
      readOnly={locked}
      {...props}
    />
  );
}

export function TextArea({ error, ...props }) {
  return <textarea className={`mf-form-textarea${error ? " mf-form-input--error" : ""}`} {...props} />;
}

export function SelectInput({ error, children, ...props }) {
  return (
    <select className={`mf-form-input mf-form-select${error ? " mf-form-input--error" : ""}`} {...props}>
      {children}
    </select>
  );
}
