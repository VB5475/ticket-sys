import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Clock3, Inbox, LoaderCircle, Ticket } from "lucide-react";
import KpiStrip from "../../components/KpiStrip";
import ListPanelHeader from "../../components/list/ListPanelHeader";
import DataGrid, { StatusBadge } from "../../components/grid/DataGrid";
import { usePageHeader } from "../../context/pageHeader";
import { useTicketStore } from "../../context/ticketStore";
import { formatDateTime } from "../../data/mockData";

export default function DashboardPage() {
  usePageHeader({ title: "Dashboard" });
  const store = useTicketStore();
  const navigate = useNavigate();

  const kpis = useMemo(() => {
    const tickets = store.tickets;
    return [
      { label: "Open Tickets", value: tickets.filter((t) => t.status !== "Closed").length, icon: Inbox },
      { label: "Pending Allocation", value: tickets.filter((t) => t.status === "Pending Allocation" || t.status === "Sent Back").length, icon: Clock3 },
      { label: "In Progress", value: tickets.filter((t) => t.status === "In Progress" || t.status === "Allocated").length, icon: LoaderCircle },
      { label: "Closed", value: tickets.filter((t) => t.status === "Closed").length, icon: CheckCircle2 },
    ];
  }, [store.tickets]);

  const recent = store.tickets.slice(0, 8);

  return (
    <div className="workspace-page workspace-page--fill">
      <KpiStrip items={kpis} />
      <section className="list-panel">
        <ListPanelHeader icon={Ticket} title="Recent Tickets" />
        <DataGrid
          pageSize={8}
          data={recent}
          columns={[
            { key: "ticketNo", label: "Ticket No." },
            { key: "ticketDate", label: "Ticket Date", render: (row) => formatDateTime(row.ticketDate) },
            { key: "projectName", label: "Project" },
            { key: "formName", label: "Form Name" },
            { key: "priority", label: "Priority", render: (row) => <StatusBadge value={row.priority} /> },
            { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
            {
              key: "action",
              label: "Action",
              action: true,
              render: (row) => (
                <button type="button" className="row-action-btn" onClick={() => navigate(`/track-ticket?no=${row.ticketNo}`)}>
                  Track
                </button>
              ),
            },
          ]}
        />
      </section>
    </div>
  );
}
