import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Ticket } from "lucide-react";
import ListPanelHeader from "../../components/list/ListPanelHeader";
import DataGrid, { StatusBadge } from "../../components/grid/DataGrid";
import { usePageHeader } from "../../context/pageHeader";
import { useSession } from "../../context/session";
import { useTicketStore } from "../../context/ticketStore";
import { formatDateTime } from "../../data/mockData";

export default function MyTicketsPage() {
  usePageHeader({ title: "My Tickets" });
  const store = useTicketStore();
  const { user } = useSession();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);

  const mine = useMemo(
    () =>
      user.isAdmin
        ? store.tickets
        : store.tickets.filter((t) => t.senderId === user.id || t.receiverId === user.id),
    [store.tickets, user.id, user.isAdmin],
  );
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return mine;
    return mine.filter((t) =>
      [t.ticketNo, t.projectName, t.formName, t.status, t.description].join(" ").toLowerCase().includes(q),
    );
  }, [mine, search]);

  return (
    <div className="workspace-page workspace-page--fill">
      <section className="list-panel">
        <ListPanelHeader
          icon={Ticket}
          title="My Tickets"
          addLabel="Generate Ticket"
          onAdd={() => navigate("/generate-ticket")}
          searchQuery={search}
          onSearchChange={setSearch}
          matchCount={filtered.length}
          totalCount={mine.length}
          pageSize={pageSize}
          onPageSizeChange={setPageSize}
        />
        <DataGrid
          pageSize={pageSize}
          data={filtered}
          emptyMessage="No tickets found for this user."
          columns={[
            { key: "ticketNo", label: "Ticket No." },
            { key: "ticketDate", label: "Ticket Date", render: (row) => formatDateTime(row.ticketDate) },
            { key: "projectName", label: "Project" },
            { key: "moduleName", label: "Module" },
            { key: "formName", label: "Form Name" },
            { key: "priority", label: "Priority", render: (row) => <StatusBadge value={row.priority} /> },
            { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
            { key: "receiverName", label: "Receiver" },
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
