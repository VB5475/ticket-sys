import { LoaderCircle } from "lucide-react";
import "./loader.css";

export default function Loader({ text = "Loading…" }) {
  return (
    <div className="loader-wrap">
      <LoaderCircle className="loader-spin" size={18} />
      <span>{text}</span>
    </div>
  );
}
