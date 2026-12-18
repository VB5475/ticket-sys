import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { AlertCircle, Eye, EyeOff, LogIn, Ticket } from "lucide-react";
import { useSession } from "../../context/session";
import { useTicketStore } from "../../context/ticketStore";
import { DEMO_PASSWORD } from "../../data/mockData";
import "./LoginPage.css";

export default function LoginPage() {
  const { user, login } = useSession();
  const store = useTicketStore();
  const navigate = useNavigate();
  const [userCode, setUserCode] = useState("JOHN");
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    const match = store.authenticate(userCode, password);
    if (!match) {
      setError("Invalid user code or password.");
      return;
    }
    login(match);
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-panel">
        <div className="login-brand">
          <div className="login-brand__logo">
            <Ticket size={26} color="#1e4a7a" />
          </div>
          <div>
            <h1>Ticketing System</h1>
            <p className="login-brand__tagline">Support Workspace</p>
          </div>
        </div>
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="login-card__header">
            <h3>Sign in</h3>
            <p>Use a mock account to open the workspace. Password for every demo user is {DEMO_PASSWORD}.</p>
          </div>
          {error ? (
            <div className="login-error">
              <AlertCircle size={14} />
              <span>{error}</span>
            </div>
          ) : null}
          <label className="login-field">
            <span>User Code</span>
            <input className="login-field__control" value={userCode} onChange={(e) => setUserCode(e.target.value)} autoComplete="username" />
          </label>
          <label className="login-field">
            <span>Password</span>
            <div className="login-field__password">
              <input
                className="login-field__control"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button type="button" className="login-field__toggle" onClick={() => setShow((v) => !v)} aria-label="Toggle password">
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>
          <button type="submit" className="login-submit">
            <LogIn size={14} />
            Sign in
          </button>
          <p className="login-hint">JOHN (Admin) · SARAH · DAVID · KET</p>
        </form>
      </div>
    </div>
  );
}
