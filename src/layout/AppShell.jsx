import { useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  BarChart3,
  ClipboardList,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeft,
  PanelLeftClose,
  PlusCircle,
  Search,
  Ticket,
  Users,
  Waypoints,
  X,
} from "lucide-react";
import { usePageHeaderState } from "../context/pageHeader";
import { useSession } from "../context/session";
import "./AppShell.css";

const NAV = [
  {
    label: "Overview",
    items: [{ to: "/", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Tickets",
    items: [
      { to: "/my-tickets", label: "My Tickets", icon: Ticket },
      { to: "/generate-ticket", label: "Generate Ticket", icon: PlusCircle },
      { to: "/track-ticket", label: "Track Ticket", icon: Search },
    ],
  },
  {
    label: "Work Queue",
    items: [
      { to: "/allocation", label: "Allocation Dashboard", icon: ClipboardList },
      { to: "/reporting", label: "Reporting", icon: Waypoints },
    ],
  },
  {
    label: "Reports",
    items: [{ to: "/reports", label: "Reports", icon: BarChart3 }],
  },
  {
    label: "Masters",
    adminOnly: true,
    items: [
      { to: "/users", label: "User Master", icon: Users },
      { to: "/projects", label: "Project Master", icon: FolderKanban },
    ],
  },
];

export default function AppShell({ children }) {
  const { header } = usePageHeaderState();
  const { user, logout } = useSession();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NAV.filter((group) => !group.adminOnly || user?.isAdmin)
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => !q || item.label.toLowerCase().includes(q)),
      }))
      .filter((group) => group.items.length);
  }, [query, user]);

  const initial = (user?.userName || "?").slice(0, 1).toUpperCase();

  return (
    <div className={`ent-shell${collapsed ? " ent-shell--collapsed" : ""}${mobileOpen ? " ent-shell--mobile-open" : ""}`}>
      <aside className="ent-sidebar">
        <div className="ent-sidebar__header">
          <div className="ent-sidebar__brand">
            <div className="ent-sidebar__logo">
              <Ticket size={16} color="#1e4a7a" />
            </div>
            {!collapsed ? <span className="ent-sidebar__name">Ticketing</span> : null}
          </div>
          <button
            type="button"
            className="ent-sidebar__collapse"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeft size={14} /> : <PanelLeftClose size={14} />}
          </button>
          <button type="button" className="ent-sidebar__mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <X size={14} />
          </button>
        </div>
        {!collapsed ? (
          <div className="ent-sidebar__search">
            <Search size={13} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search menu…" />
          </div>
        ) : null}
        <nav className="ent-sidebar__nav">
          {groups.map((group) => (
            <div key={group.label} className="ent-sidebar__section">
              {!collapsed ? <div className="ent-sidebar__section-label">{group.label}</div> : null}
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) => `ent-sidebar__link${isActive ? " ent-sidebar__link--active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                    title={item.label}
                  >
                    <span className="ent-sidebar__link-icon">
                      <Icon size={16} />
                    </span>
                    {!collapsed ? <span>{item.label}</span> : null}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="ent-sidebar__footer">{!collapsed ? "Mock data workspace" : "v0"}</div>
      </aside>
      {mobileOpen ? <button type="button" className="ent-shell__backdrop" onClick={() => setMobileOpen(false)} aria-label="Close navigation" /> : null}
      <div className="ent-main">
        <header className="ent-topbar">
          <div className="ent-topbar__left">
            <button type="button" className="ent-topbar__hamburger" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
              <Menu size={18} />
            </button>
            <h1 className="ent-topbar__title">{header?.title}</h1>
          </div>
          <div className="ent-topbar__actions">
            <div className="ent-topbar__profile">
              <div className="ent-topbar__profile-text">
                <span className="ent-topbar__profile-name">{user?.userName}</span>
                <span className="ent-topbar__profile-role">{user?.userCode}</span>
              </div>
              <div className="ent-topbar__avatar">{initial}</div>
            </div>
            <button
              type="button"
              className="ent-topbar__logout"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              <LogOut size={14} />
              Log out
            </button>
          </div>
        </header>
        <main className="ent-content">{children}</main>
      </div>
    </div>
  );
}
