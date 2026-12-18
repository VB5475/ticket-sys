import { useState } from "react";
import { FolderKanban, Save } from "lucide-react";
import Modal from "../../components/ui/Modal";
import FormField, { TextInput } from "../../components/forms/FormField";

const blank = {
  id: "",
  code: "",
  name: "",
  clientName: "",
  isActive: true,
  userIds: [],
};

export default function ProjectMasterForm({ isOpen, mode, record, users, existingProjects, onClose, onSave }) {
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [openedKey, setOpenedKey] = useState(null);
  const currentKey = isOpen ? record?.id || "new" : null;
  if (currentKey !== openedKey) {
    setOpenedKey(currentKey);
    if (isOpen) {
      setForm(record ? { ...blank, ...record } : blank);
      setErrors({});
    }
  }

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const availableUsers = users.filter((u) => !form.userIds.includes(u.id));

  const handleSave = () => {
    const next = {};
    if (!form.code.trim()) next.code = "Enter project code.";
    if (!form.name.trim()) next.name = "Enter project name.";
    if (!form.clientName.trim()) next.clientName = "Enter client name.";
    if (!form.userIds.length) next.userIds = "Bind at least one user.";
    const duplicate = existingProjects.some(
      (p) => p.code.toLowerCase() === form.code.trim().toLowerCase() && p.id !== form.id,
    );
    if (duplicate) next.code = "Project code already exists.";
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({
      ...form,
      id: form.id || `p${Date.now()}`,
      code: form.code.trim().toUpperCase(),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === "add" ? "Project Master" : "Edit Project"}
      subtitle="Maintain project identity and user binding."
      icon={<FolderKanban size={16} />}
      size="md"
      footer={
        <>
          <button type="button" className="master-modal-btn master-modal-btn--cancel" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="master-modal-btn master-modal-btn--save" onClick={handleSave}>
            <Save size={13} /> Save
          </button>
        </>
      }
    >
      <div className="mf-form">
        <FormField label="Code" required error={errors.code}>
          <TextInput value={form.code} onChange={(e) => setField("code", e.target.value)} placeholder="Enter Project Code" error={errors.code} />
        </FormField>
        <FormField label="Name" required error={errors.name}>
          <TextInput value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="Enter Project Name" error={errors.name} />
        </FormField>
        <FormField label="Client Name" required wide error={errors.clientName}>
          <TextInput value={form.clientName} onChange={(e) => setField("clientName", e.target.value)} placeholder="Enter Client Name" error={errors.clientName} />
        </FormField>
        <FormField label="Is Active" required>
          <div className="mf-radio-row">
            <label>
              <input type="radio" checked={form.isActive === true} onChange={() => setField("isActive", true)} /> Yes
            </label>
            <label>
              <input type="radio" checked={form.isActive === false} onChange={() => setField("isActive", false)} /> No
            </label>
          </div>
        </FormField>
        <FormField label="Project wise User Binding" required wide error={errors.userIds}>
          <div className="mf-chip-bind">
            {form.userIds.map((id) => {
              const user = users.find((u) => u.id === id);
              return (
                <span key={id} className="mf-chip">
                  {user ? `${user.userName}${user.isAdmin ? " (Admin)" : ""}` : id}
                  <button type="button" onClick={() => setField("userIds", form.userIds.filter((x) => x !== id))} aria-label="Remove user">
                    ×
                  </button>
                </span>
              );
            })}
            <select
              value=""
              onChange={(e) => {
                if (e.target.value) setField("userIds", [...form.userIds, e.target.value]);
              }}
            >
              <option value="">Select users to bind to this project...</option>
              {availableUsers.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.userName}
                </option>
              ))}
            </select>
          </div>
        </FormField>
      </div>
    </Modal>
  );
}
