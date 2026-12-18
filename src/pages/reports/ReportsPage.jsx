import { useMemo, useState } from "react";
import { BarChart3 } from "lucide-react";
import FormField, { SelectInput, TextInput } from "../../components/forms/FormField";
import ListPanelHeader from "../../components/list/ListPanelHeader";
import DataGrid, { StatusBadge } from "../../components/grid/DataGrid";
import { usePageHeader } from "../../context/pageHeader";
import { useTicketStore } from "../../context/ticketStore";
import { PRIORITIES, TICKET_STATUSES, formatDateTime } from "../../data/mockData";

export default function ReportsPage() {
  usePageHeader({ title: "Reports" });
  const store = useTicketStore();
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    projectId: "",
    status: "",
    priority: "",
    search: "",
  });

  const filtered = useMemo(() => {
    return store.tickets.filter((t) => {
      const day = t.ticketDate.slice(0, 10);
      if (filters.from && day < filters.from) return false;
      if (filters.to && day > filters.to) return false;
      if (filters.projectId && t.projectId !== filters.projectId) return false;
      if (filters.status && t.status !== filters.status) return false;
      if (filters.priority && t.priority !== filters.priority) return false;
      const q = filters.search.trim().toLowerCase();
      if (q && ![t.ticketNo, t.projectName, t.formName, t.senderName, t.receiverName].join(" ").toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [store.tickets, filters]);

  const setFilter = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  const exportCsv = () => {
    const header = ["Ticket No", "Date", "Project", "Form", "Priority", "Status", "Sender", "Receiver"];
    const lines = filtered.map((t) =>
      [t.ticketNo, formatDateTime(t.ticketDate), t.projectName, t.formName, t.priority, t.status, t.senderName, t.receiverName]
        .map((v) => `"${String(v).replaceAll('"', '""')}"`)
        .join(","),
    );
    const blob = new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ticket-report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="workspace-page workspace-page--fill">
      <div className="filter-strip">
        <FormField label="From Date">
          <TextInput type="date" value={filters.from} onChange={(e) => setFilter("from", e.target.value)} />
        </FormField>
        <FormField label="To Date">
          <TextInput type="date" value={filters.to} onChange={(e) => setFilter("to", e.target.value)} />
        </FormField>
        <FormField label="Project">
          <SelectInput value={filters.projectId} onChange={(e) => setFilter("projectId", e.target.value)}>
            <option value="">All projects</option>
            {store.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </SelectInput>
        </FormField>
        <FormField label="Status">
          <SelectInput value={filters.status} onChange={(e) => setFilter("status", e.target.value)}>
            <option value="">All statuses</option>
            {TICKET_STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </SelectInput>
        </FormField>
        <FormField label="Priority">
          <SelectInput value={filters.priority} onChange={(e) => setFilter("priority", e.target.value)}>
            <option value="">All priorities</option>
            {PRIORITIES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </SelectInput>
        </FormField>
      </div>
      <section className="list-panel">
        <ListPanelHeader
          icon={BarChart3}
          title="Ticket Report"
          searchQuery={filters.search}
          onSearchChange={(value) => setFilter("search", value)}
          matchCount={filtered.length}
          totalCount={store.tickets.length}
          pageSize={pageSize}
          onPageSizeChange={setPageSize}
        >
          <button type="button" className="list-panel__add-btn" onClick={exportCsv}>
            Export CSV
          </button>
        </ListPanelHeader>
        <DataGrid
          pageSize={pageSize}
          data={filtered}
          columns={[
            { key: "ticketNo", label: "Ticket No." },
            { key: "ticketDate", label: "Ticket Date", render: (row) => formatDateTime(row.ticketDate) },
            { key: "clientName", label: "Client" },
            { key: "projectName", label: "Project" },
            { key: "moduleName", label: "Module" },
            { key: "formName", label: "Form Name" },
            { key: "priority", label: "Priority", render: (row) => <StatusBadge value={row.priority} /> },
            { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
            { key: "senderName", label: "Sender" },
            { key: "receiverName", label: "Receiver" },
          ]}
        />
      </section>
    </div>
  );
}
