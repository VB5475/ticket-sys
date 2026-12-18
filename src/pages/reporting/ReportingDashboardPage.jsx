import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PhoneForwarded, Play, RotateCcw, CheckCircle2, Waypoints } from "lucide-react";
import ListPanelHeader from "../../components/list/ListPanelHeader";
import DataGrid from "../../components/grid/DataGrid";
import Modal from "../../components/ui/Modal";
import { useNotification } from "../../context/notification";
import { usePageHeader } from "../../context/pageHeader";
import { useSession } from "../../context/session";
import { useTicketStore } from "../../context/ticketStore";
import { formatDateTime } from "../../data/mockData";
import "./ReportingDashboardPage.css";

export default function ReportingDashboardPage() {
  usePageHeader({ title: "Reporting Dashboard" });
  const store = useTicketStore();
  const { user } = useSession();
  const notify = useNotification();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [active, setActive] = useState(null);
  const [note, setNote] = useState("");

  const queue = useMemo(() => {
    return store.tickets.filter((t) => {
      const mine = user.isAdmin || t.receiverId === user.id;
      return mine && (t.status === "Allocated" || t.status === "In Progress");
    });
  }, [store.tickets, user]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return queue;
    return queue.filter((t) =>
      [t.ticketNo, t.senderName, t.clientName, t.projectName, t.moduleName, t.formName].join(" ").toLowerCase().includes(q),
    );
  }, [queue, search]);

  const runAction = (action) => {
    if (!active) return;
    if (action === "Generate New Call") {
      navigate("/generate-ticket", {
        state: {
          projectId: active.projectId,
          moduleId: active.moduleId,
          formName: active.formName,
          description: `Follow-up of ${active.ticketNo}: ${active.description}`,
          priority: active.priority,
          ticketType: active.ticketType,
        },
      });
      return;
    }
    store.reportTicket(active.id, action, note, user);
    notify.success(`${active.ticketNo}: ${action}`);
    setActive(null);
    setNote("");
  };

  return (
    <div className="workspace-page workspace-page--fill">
      <section className="list-panel">
        <ListPanelHeader
          icon={Waypoints}
          title="Reporting Dashboard"
          searchQuery={search}
          onSearchChange={setSearch}
          matchCount={filtered.length}
          totalCount={queue.length}
          pageSize={pageSize}
          onPageSizeChange={setPageSize}
        />
        <DataGrid
          pageSize={pageSize}
          data={filtered}
          emptyMessage="No tickets waiting for reporting."
          columns={[
            {
              key: "action",
              label: "Action",
              action: true,
              render: (row) => (
                <button
                  type="button"
                  className="row-action-btn"
                  onClick={() => {
                    setActive(row);
                    setNote("");
                  }}
                >
                  Reporting
                </button>
              ),
            },
            { key: "sr", label: "Sr.No", render: (_row, idx) => idx + 1 },
            { key: "ticketDate", label: "Receive Date", render: (row) => formatDateTime(row.ticketDate) },
            { key: "senderName", label: "Sender" },
            { key: "clientName", label: "Client" },
            { key: "projectName", label: "Project Name" },
            { key: "moduleName", label: "Module Name" },
            { key: "formName", label: "Form Name" },
            { key: "allocationRemarks", label: "Allocation Remarks" },
          ]}
        />
      </section>

      <Modal
        isOpen={Boolean(active)}
        onClose={() => setActive(null)}
        title="Ticket Reporting Action"
        size="md"
        footer={
          <button type="button" className="master-modal-btn master-modal-btn--cancel" onClick={() => setActive(null)}>
            Cancel
          </button>
        }
      >
        {active ? (
          <div className="report-action">
            <p className="report-action__meta">
              Ticket #{active.ticketNo} • Project: {active.projectName} • Module: {active.moduleName} • Form: {active.formName}
            </p>
            <textarea
              className="mf-form-textarea"
              rows={3}
              placeholder="Optional reporting remarks..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <div className="report-action__grid">
              <button type="button" className="report-action__btn report-action__btn--continue" onClick={() => runAction("Continue")}>
                <Play size={14} /> Continue
              </button>
              <button type="button" className="report-action__btn report-action__btn--back" onClick={() => runAction("Send Back")}>
                <RotateCcw size={14} /> Send Back
              </button>
              <button type="button" className="report-action__btn report-action__btn--done" onClick={() => runAction("Action Taken")}>
                <CheckCircle2 size={14} /> Action Taken
              </button>
              <button type="button" className="report-action__btn report-action__btn--call" onClick={() => runAction("Generate New Call")}>
                <PhoneForwarded size={14} /> Generate New Call
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
