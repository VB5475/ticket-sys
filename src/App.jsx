import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import AppShell from "./layout/AppShell";
import { useSession } from "./context/session";
import LoginPage from "./pages/login/LoginPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import MyTicketsPage from "./pages/my-tickets/MyTicketsPage";
import GenerateTicketPage from "./pages/generate-ticket/GenerateTicketPage";
import TrackTicketPage from "./pages/track-ticket/TrackTicketPage";
import AllocationDashboardPage from "./pages/allocation/AllocationDashboardPage";
import ReportingDashboardPage from "./pages/reporting/ReportingDashboardPage";
import ReportsPage from "./pages/reports/ReportsPage";
import UserMasterPage from "./pages/user-master/UserMasterPage";
import ProjectMasterPage from "./pages/project-master/ProjectMasterPage";

function RequireAuth() {
  const { user } = useSession();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}

function RequireAdmin() {
  const { user } = useSession();
  if (!user?.isAdmin) return <Navigate to="/" replace />;
  return <Outlet />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireAuth />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/my-tickets" element={<MyTicketsPage />} />
        <Route path="/generate-ticket" element={<GenerateTicketPage />} />
        <Route path="/track-ticket" element={<TrackTicketPage />} />
        <Route path="/allocation" element={<AllocationDashboardPage />} />
        <Route path="/reporting" element={<ReportingDashboardPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route element={<RequireAdmin />}>
          <Route path="/users" element={<UserMasterPage />} />
          <Route path="/projects" element={<ProjectMasterPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
