import { useNotification } from "../../context/notification";
import "./toast.css";

export default function ToastHost() {
  const { toasts } = useNotification();
  if (!toasts.length) return null;
  return (
    <div className="toast-host" role="status">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.tone}`}>
          {toast.message}
        </div>
      ))}
    </div>
  );
}
