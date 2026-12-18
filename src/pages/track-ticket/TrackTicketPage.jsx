import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import FormField, { TextInput } from "../../components/forms/FormField";
import { StatusBadge } from "../../components/grid/DataGrid";
import { usePageHeader } from "../../context/pageHeader";
import { useTicketStore } from "../../context/ticketStore";
import { formatDate, formatDateTime } from "../../data/mockData";
import "./TrackTicketPage.css";

export default function TrackTicketPage() {
  usePageHeader({ title: "Track Ticket" });
  const store = useTicketStore();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("no") || "");
  const ticketNo = (params.get("no") || query).trim().toUpperCase();

  const ticket = useMemo(
    () => store.tickets.find((t) => t.ticketNo.toUpperCase() === ticketNo),
    [store.tickets, ticketNo],
  );

  const handleSearch = (e) => {
    e.preventDefault();
    setParams(query.trim() ? { no: query.trim() } : {});
  };

  return (
    <div className="workspace-page track-page">
      <form className="filter-strip" onSubmit={handleSearch}>
        <FormField label="Ticket No.">
          <TextInput value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. TKT-1042" />
        </FormField>
        <div className="filter-strip__actions">
          <button type="submit" className="list-panel__add-btn">
            <Search size={14} />
            Track
          </button>
        </div>
      </form>

      {!ticketNo ? (
        <div className="workspace-empty">
          <Search size={28} />
          <p>Enter a ticket number to view status, allocation, and history.</p>
        </div>
      ) : !ticket ? (
        <div className="workspace-empty">
          <Search size={28} />
          <p>No ticket found for {ticketNo}.</p>
        </div>
      ) : (
        <>
          <section className="form-card">
            <header className="form-card__header">Ticket {ticket.ticketNo}</header>
            <div className="mf-form mf-form--3">
              <FormField label="Status">
                <div className="track-status">
                  <StatusBadge value={ticket.status} />
                </div>
              </FormField>
              <FormField label="Ticket Date">
                <TextInput locked value={formatDateTime(ticket.ticketDate)} />
              </FormField>
              <FormField label="Expected Date">
                <TextInput locked value={formatDate(ticket.expectedDate)} />
              </FormField>
              <FormField label="Project">
                <TextInput locked value={ticket.projectName} />
              </FormField>
              <FormField label="Module">
                <TextInput locked value={ticket.moduleName} />
              </FormField>
              <FormField label="Form Name">
                <TextInput locked value={ticket.formName} />
              </FormField>
              <FormField label="Sender">
                <TextInput locked value={ticket.senderName} />
              </FormField>
              <FormField label="Receiver">
                <TextInput locked value={ticket.receiverName} />
              </FormField>
              <FormField label="Priority">
                <TextInput locked value={ticket.priority} />
              </FormField>
              <FormField label="Description" wide>
                <TextInput locked value={ticket.description} />
              </FormField>
              <FormField label="Allocation Remarks" wide>
                <TextInput locked value={ticket.allocationRemarks || "—"} />
              </FormField>
            </div>
          </section>
          <section className="form-card">
            <header className="form-card__header">History</header>
            <ol className="track-history">
              {ticket.history.map((item, idx) => (
                <li key={`${item.at}-${idx}`}>
                  <strong>{item.action}</strong>
                  <span>
                    {item.by} · {formatDateTime(item.at)}
                  </span>
                  {item.note ? <p>{item.note}</p> : null}
                </li>
              ))}
            </ol>
          </section>
        </>
      )}
    </div>
  );
}
