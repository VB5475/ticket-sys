import { useMemo, useState } from "react";
import { FolderKanban, Pencil } from "lucide-react";
import ListPanelHeader from "../../components/list/ListPanelHeader";
import DataGrid, { StatusBadge } from "../../components/grid/DataGrid";
import { useNotification } from "../../context/notification";
import { usePageHeader } from "../../context/pageHeader";
import { useTicketStore } from "../../context/ticketStore";
import ProjectMasterForm from "./ProjectMasterForm";

export default function ProjectMasterPage() {
  usePageHeader({ title: "Project Master" });
  const store = useTicketStore();
  const notify = useNotification();
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [modal, setModal] = useState({ open: false, mode: "add", record: null });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return store.projects;
    return store.projects.filter((p) => [p.code, p.name, p.clientName].join(" ").toLowerCase().includes(q));
  }, [store.projects, search]);

  return (
    <div className="workspace-page workspace-page--fill">
      <section className="list-panel">
        <ListPanelHeader
          icon={FolderKanban}
          title="Project Master"
          onAdd={() => setModal({ open: true, mode: "add", record: null })}
          searchQuery={search}
          onSearchChange={setSearch}
          matchCount={filtered.length}
          totalCount={store.projects.length}
          pageSize={pageSize}
          onPageSizeChange={setPageSize}
        />
        <DataGrid
          pageSize={pageSize}
          data={filtered}
          columns={[
            {
              key: "action",
              label: "Action",
              action: true,
              render: (row) => (
                <button type="button" className="icon-edit-btn" onClick={() => setModal({ open: true, mode: "edit", record: row })} aria-label="Edit project">
                  <Pencil size={13} />
                </button>
              ),
            },
            { key: "code", label: "Code" },
            { key: "name", label: "Name" },
            { key: "clientName", label: "Client Name" },
            { key: "isActive", label: "Is Active", render: (row) => <StatusBadge value={row.isActive ? "Yes" : "No"} /> },
            {
              key: "users",
              label: "Bound Users",
              render: (row) =>
                row.userIds
                  .map((id) => store.userById(id)?.userName)
                  .filter(Boolean)
                  .join(", ") || "—",
            },
          ]}
        />
      </section>
      <ProjectMasterForm
        isOpen={modal.open}
        mode={modal.mode}
        record={modal.record}
        users={store.users}
        existingProjects={store.projects}
        onClose={() => setModal({ open: false, mode: "add", record: null })}
        onSave={(record) => {
          store.saveProject(record);
          notify.success("Project saved.");
          setModal({ open: false, mode: "add", record: null });
        }}
      />
    </div>
  );
}
