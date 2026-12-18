import { useState } from "react";
import { Save, Users } from "lucide-react";
import Modal from "../../components/ui/Modal";
import FormField, { SelectInput, TextInput } from "../../components/forms/FormField";
import { DEPARTMENTS, USER_TYPES } from "../../data/mockData";

const blank = {
  id: "",
  userCode: "",
  userName: "",
  password: "",
  verifyPassword: "",
  dateOfJoining: "",
  department: "",
  isAdmin: false,
  email: "",
  userType: "",
  projectIds: [],
};

function initialForm(record) {
  return record ? { ...blank, ...record, password: "", verifyPassword: "" } : blank;
}

export default function UserMasterForm({ isOpen, mode, record, projects, existingUsers, onClose, onSave }) {
  const [form, setForm] = useState(() => initialForm(record));
  const [errors, setErrors] = useState({});
  const [openedKey, setOpenedKey] = useState(null);
  const currentKey = isOpen ? record?.id || "new" : null;
  if (currentKey !== openedKey) {
    setOpenedKey(currentKey);
    if (isOpen) {
      setForm(initialForm(record));
      setErrors({});
    }
  }

  const setField = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "userCode") {
        const match = existingUsers.find((u) => u.userCode.toLowerCase() === String(value).trim().toLowerCase() && u.id !== prev.id);
        if (match && !prev.userName) next.userName = match.userName;
      }
      return next;
    });
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const toggleProject = (projectId) => {
    setForm((prev) => ({
      ...prev,
      projectIds: prev.projectIds.includes(projectId)
        ? prev.projectIds.filter((id) => id !== projectId)
        : [...prev.projectIds, projectId],
    }));
  };

  const handleSave = () => {
    const next = {};
    if (!form.userCode.trim()) next.userCode = "Enter user code.";
    if (!form.userName.trim()) next.userName = "Enter user name.";
    if (mode === "add" && !form.password) next.password = "Enter password.";
    if ((form.password || form.verifyPassword) && form.password !== form.verifyPassword) {
      next.verifyPassword = "Passwords do not match.";
    }
    if (!form.dateOfJoining) next.dateOfJoining = "Select date of joining.";
    if (!form.department) next.department = "Select department.";
    if (!form.projectIds.length) next.projectIds = "Select at least one project.";
    if (!form.email.trim()) next.email = "Enter email id.";
    if (!form.userType) next.userType = "Select user type.";
    const duplicate = existingUsers.some(
      (u) => u.userCode.toLowerCase() === form.userCode.trim().toLowerCase() && u.id !== form.id,
    );
    if (duplicate) next.userCode = "User code already exists.";
    setErrors(next);
    if (Object.keys(next).length) return;

    onSave({
      ...form,
      id: form.id || `u${Date.now()}`,
      userCode: form.userCode.trim().toUpperCase(),
      password: form.password || record?.password,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === "add" ? "User Master" : "Edit User"}
      subtitle="Create or update a system login."
      icon={<Users size={16} />}
      size="lg"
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
        <FormField label="User Code" required error={errors.userCode}>
          <TextInput value={form.userCode} onChange={(e) => setField("userCode", e.target.value)} placeholder="Enter User Code" error={errors.userCode} />
        </FormField>
        <FormField label="User Name" required error={errors.userName}>
          <TextInput value={form.userName} onChange={(e) => setField("userName", e.target.value)} placeholder="Auto Fill" error={errors.userName} />
        </FormField>
        <FormField label="Password" required={mode === "add"} error={errors.password}>
          <TextInput type="password" value={form.password} onChange={(e) => setField("password", e.target.value)} placeholder="Enter Password" error={errors.password} />
        </FormField>
        <FormField label="Date Of Joining" required error={errors.dateOfJoining}>
          <TextInput type="date" value={form.dateOfJoining} onChange={(e) => setField("dateOfJoining", e.target.value)} error={errors.dateOfJoining} />
        </FormField>
        <FormField label="Department" required error={errors.department}>
          <SelectInput value={form.department} onChange={(e) => setField("department", e.target.value)} error={errors.department}>
            <option value="">Select Department</option>
            {DEPARTMENTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </SelectInput>
        </FormField>
        <FormField label="Verify Password" required={mode === "add"} error={errors.verifyPassword}>
          <TextInput type="password" value={form.verifyPassword} onChange={(e) => setField("verifyPassword", e.target.value)} placeholder="Re-enter Password" error={errors.verifyPassword} />
        </FormField>
        <FormField label="Work for Projects" required error={errors.projectIds}>
          <div className="mf-check-list">
            {projects.map((p) => (
              <label key={p.id}>
                <input type="checkbox" checked={form.projectIds.includes(p.id)} onChange={() => toggleProject(p.id)} />
                {p.name}
              </label>
            ))}
          </div>
        </FormField>
        <FormField label="Is Admin User" required>
          <div className="mf-radio-row">
            <label>
              <input type="radio" checked={form.isAdmin === true} onChange={() => setField("isAdmin", true)} /> Yes
            </label>
            <label>
              <input type="radio" checked={form.isAdmin === false} onChange={() => setField("isAdmin", false)} /> No
            </label>
          </div>
        </FormField>
        <FormField label="Email Id" required wide error={errors.email}>
          <TextInput type="email" value={form.email} onChange={(e) => setField("email", e.target.value)} placeholder="Enter Email Id" error={errors.email} />
        </FormField>
        <FormField label="User Type" required error={errors.userType}>
          <SelectInput value={form.userType} onChange={(e) => setField("userType", e.target.value)} error={errors.userType}>
            <option value="">Select User Type</option>
            {USER_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </SelectInput>
        </FormField>
      </div>
    </Modal>
  );
}
