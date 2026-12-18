import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import ActionBar from "../../components/ui/ActionBar";
import FormField, { SelectInput, TextArea, TextInput } from "../../components/forms/FormField";
import { useNotification } from "../../context/notification";
import { usePageHeader } from "../../context/pageHeader";
import { useSession } from "../../context/session";
import { useTicketStore } from "../../context/ticketStore";
import { PRIORITIES, TICKET_TYPES, formatDate, nextTicketNo, todayIsoDate } from "../../data/mockData";
import "./GenerateTicketPage.css";

const emptyForm = (prefill = {}) => ({
  projectId: prefill.projectId || "",
  moduleId: prefill.moduleId || "",
  formName: prefill.formName || "",
  description: prefill.description || "",
  priority: prefill.priority || "",
  ticketType: prefill.ticketType || "",
  expectedDate: prefill.expectedDate || todayIsoDate(),
});

export default function GenerateTicketPage() {
  usePageHeader({ title: "Generate Ticket" });
  const store = useTicketStore();
  const { user } = useSession();
  const notify = useNotification();
  const navigate = useNavigate();
  const location = useLocation();
  const prefill = location.state || {};
  const [form, setForm] = useState(() => emptyForm(prefill));
  const [errors, setErrors] = useState({});

  const ticketNo = useMemo(() => nextTicketNo(store.tickets), [store.tickets]);
  const modules = store.modulesForProject(form.projectId);
  const forms = store.formsForModule(form.moduleId);
  const projects = store.projects.filter((p) => p.isActive && (user.isAdmin || user.projectIds.includes(p.id)));

  const setField = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "projectId") {
        next.moduleId = "";
        next.formName = "";
      }
      if (key === "moduleId") next.formName = "";
      return next;
    });
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.projectId) next.projectId = "Select a project.";
    if (!form.moduleId) next.moduleId = "Select a module.";
    if (!form.formName) next.formName = "Select a form.";
    if (!form.description.trim()) next.description = "Enter ticket description.";
    if (!form.priority) next.priority = "Select a priority.";
    if (!form.ticketType) next.ticketType = "Select a ticket type.";
    if (!form.expectedDate) next.expectedDate = "Select an expected date.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = () => {
    if (!validate()) {
      notify.error("Please fix the highlighted fields.");
      return;
    }
    const created = store.createTicket(form, user);
    notify.success(`Ticket ${created.ticketNo} saved.`);
    navigate("/my-tickets");
  };

  return (
    <div className="workspace-page generate-page">
      <section className="form-card">
        <header className="form-card__header">
          <PlusCircle size={14} />
          Generate Ticket
        </header>
        <div className="mf-form">
          <FormField label="Ticket No." required>
            <TextInput locked value={ticketNo} />
          </FormField>
          <FormField label="Ticket Date (TranDate)" required>
            <TextInput locked value={formatDate(new Date())} />
          </FormField>
          <FormField label="Expected Date" required error={errors.expectedDate}>
            <TextInput type="date" value={form.expectedDate} onChange={(e) => setField("expectedDate", e.target.value)} error={errors.expectedDate} />
          </FormField>
          <FormField label="Project" required error={errors.projectId}>
            <SelectInput value={form.projectId} onChange={(e) => setField("projectId", e.target.value)} error={errors.projectId}>
              <option value="">Select Project</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </SelectInput>
          </FormField>
          <FormField label="Module" required error={errors.moduleId}>
            <SelectInput value={form.moduleId} onChange={(e) => setField("moduleId", e.target.value)} error={errors.moduleId} disabled={!form.projectId}>
              <option value="">Select Module</option>
              {modules.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </SelectInput>
          </FormField>
          <FormField label="Form Name" required error={errors.formName}>
            <SelectInput value={form.formName} onChange={(e) => setField("formName", e.target.value)} error={errors.formName} disabled={!form.moduleId}>
              <option value="">Select Form</option>
              {forms.map((f) => (
                <option key={f.id} value={f.name}>
                  {f.name}
                </option>
              ))}
            </SelectInput>
          </FormField>
          <FormField label="Priority" required error={errors.priority}>
            <SelectInput value={form.priority} onChange={(e) => setField("priority", e.target.value)} error={errors.priority}>
              <option value="">Select Priority</option>
              {PRIORITIES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </SelectInput>
          </FormField>
          <FormField label="Ticket Type" required error={errors.ticketType}>
            <SelectInput value={form.ticketType} onChange={(e) => setField("ticketType", e.target.value)} error={errors.ticketType}>
              <option value="">Select Ticket Type</option>
              {TICKET_TYPES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </SelectInput>
          </FormField>
          <FormField label="Description" required wide error={errors.description}>
            <TextArea
              rows={4}
              placeholder="Enter ticket description / issue details..."
              value={form.description}
              onChange={(e) => setField("description", e.target.value)}
              error={errors.description}
            />
          </FormField>
        </div>
        <ActionBar onSave={handleSave} onCancel={() => navigate("/")} />
      </section>
    </div>
  );
}
