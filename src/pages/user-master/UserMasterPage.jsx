import { useMemo, useState } from "react";
import { Pencil, Users } from "lucide-react";
import ListPanelHeader from "../../components/list/ListPanelHeader";
import DataGrid, { StatusBadge } from "../../components/grid/DataGrid";
import { useNotification } from "../../context/notification";
import { usePageHeader } from "../../context/pageHeader";
import { useTicketStore } from "../../context/ticketStore";
import { formatDate } from "../../data/mockData";
import UserMasterForm from "./UserMasterForm";

export default function UserMasterPage() {
  usePageHeader({ title: "User Master" });
  const store = useTicketStore();
  const notify = useNotification();
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [modal, setModal] = useState({ open: false, mode: "add", record: null });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return store.users;
    return store.users.filter((u) =>
      [u.userCode, u.userName, u.department, u.email, u.userType].join(" ").toLowerCase().includes(q),
    );
  }, [store.users, search]);

  return (
    <div className="workspace-page workspace-page--fill">
      <section className="list-panel">
        <ListPanelHeader
          icon={Users}
          title="User Master"
          onAdd={() => setModal({ open: true, mode: "add", record: null })}
          searchQuery={search}
          onSearchChange={setSearch}
          matchCount={filtered.length}
          totalCount={store.users.length}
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
                <button type="button" className="icon-edit-btn" onClick={() => setModal({ open: true, mode: "edit", record: row })} aria-label="Edit user">
                  <Pencil size={13} />
                </button>
              ),
            },
            { key: "userCode", label: "User Code" },
            { key: "userName", label: "User Name" },
            { key: "department", label: "Department" },
            { key: "dateOfJoining", label: "Date Of Joining", render: (row) => formatDate(row.dateOfJoining) },
            { key: "email", label: "Email Id" },
            { key: "userType", label: "User Type" },
            { key: "isAdmin", label: "Admin", render: (row) => <StatusBadge value={row.isAdmin ? "Yes" : "No"} /> },
          ]}
        />
      </section>
      <UserMasterForm
        isOpen={modal.open}
        mode={modal.mode}
        record={modal.record}
        projects={store.projects}
        existingUsers={store.users}
        onClose={() => setModal({ open: false, mode: "add", record: null })}
        onSave={(record) => {
          store.saveUser(record);
          notify.success("User saved.");
          setModal({ open: false, mode: "add", record: null });
        }}
      />
    </div>
  );
}
