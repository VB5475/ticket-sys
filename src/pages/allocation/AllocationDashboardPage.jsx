import { useMemo, useState } from "react";
import { ClipboardList } from "lucide-react";
import ListPanelHeader from "../../components/list/ListPanelHeader";
import DataGrid from "../../components/grid/DataGrid";
import { useNotification } from "../../context/notification";
import { usePageHeader } from "../../context/pageHeader";
import { useSession } from "../../context/session";
import { useTicketStore } from "../../context/ticketStore";
import { formatDateTime } from "../../data/mockData";

export default function AllocationDashboardPage() {
  usePageHeader({ title: "Allocation Dashboard" });
  const store = useTicketStore();
  const { user } = useSession();
  const notify = useNotification();
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [drafts, setDrafts] = useState({});

  const pending = useMemo(
    () => store.tickets.filter((t) => t.status === "Pending Allocation" || t.status === "Sent Back"),
    [store.tickets],
  );
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return pending;
    return pending.filter((t) =>
      [t.ticketNo, t.clientName, t.projectName, t.moduleName, t.formName, t.senderName].join(" ").toLowerCase().includes(q),
    );
  }, [pending, search]);

  const draftFor = (row) => drafts[row.id] || { remarks: row.allocationRemarks || "", receiverId: row.receiverId || "" };

  const setDraft = (id, patch) => {
    setDrafts((prev) => ({ ...prev, [id]: { ...draftFor({ id, allocationRemarks: "", receiverId: "" }), ...prev[id], ...patch } }));
  };

  const handleAllocate = (row) => {
    const draft = draftFor(row);
    if (!draft.receiverId) {
      notify.error("Select a receiver user.");
      return;
    }
    store.allocateTicket(row.id, { receiverId: draft.receiverId, allocationRemarks: draft.remarks }, user);
    notify.success(`${row.ticketNo} allocated.`);
  };

  return (
    <div className="workspace-page workspace-page--fill">
      <section className="list-panel">
        <ListPanelHeader
          icon={ClipboardList}
          title="Pending For Allocation Dashboard"
          searchQuery={search}
          onSearchChange={setSearch}
          matchCount={filtered.length}
          totalCount={pending.length}
          pageSize={pageSize}
          onPageSizeChange={setPageSize}
        />
        <DataGrid
          pageSize={pageSize}
          data={filtered}
          emptyMessage="No tickets pending allocation."
          columns={[
            {
              key: "action",
              label: "Action",
              action: true,
              render: (row) => (
                <button type="button" className="row-action-btn" onClick={() => handleAllocate(row)}>
                  Allocate
                </button>
              ),
            },
            { key: "sr", label: "Sr.No", render: (_row, idx) => idx + 1 },
            { key: "ticketDate", label: "Ticket Date", render: (row) => formatDateTime(row.ticketDate) },
            { key: "clientName", label: "Client" },
            { key: "projectName", label: "Project Name" },
            { key: "moduleName", label: "Module Name" },
            { key: "formName", label: "Form Name" },
            { key: "senderName", label: "Sender User Name" },
            {
              key: "allocationRemarks",
              label: "Allocation Remarks",
              render: (row) => (
                <input
                  className="grid-inline-input"
                  placeholder="Enter allocation remarks..."
                  value={draftFor(row).remarks}
                  onChange={(e) => setDraft(row.id, { remarks: e.target.value })}
                />
              ),
            },
            {
              key: "receiver",
              label: "Receiver User Name",
              render: (row) => (
                <select
                  className="grid-inline-select"
                  value={draftFor(row).receiverId}
                  onChange={(e) => setDraft(row.id, { receiverId: e.target.value })}
                >
                  <option value="">Select user</option>
                  {store.usersForProject(row.projectId).map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.userName}
                    </option>
                  ))}
                </select>
              ),
            },
          ]}
        />
      </section>
    </div>
  );
}
