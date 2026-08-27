import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { SUBJECTS, PRIORITIES } from "../../data/tasks";
import "./AddTask.css";

const EMPTY_FORM = {
  title: "",
  subject: SUBJECTS[0],
  priority: "Medium",
  deadline: "",
  notes: "",
};

function AddTask({ tasks = [], onAdd, onUpdate, isEditing = false }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [notFound, setNotFound] = useState(false);

  // When editing, load the existing task into the form once tasks are available.
  useEffect(() => {
    if (!isEditing) return;
    const existing = tasks.find((t) => t.id === id);
    if (existing) {
      setForm({
        title: existing.title,
        subject: existing.subject,
        priority: existing.priority,
        deadline: existing.deadline,
        notes: existing.notes || "",
      });
    } else {
      setNotFound(true);
    }
  }, [isEditing, id, tasks]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = "Give the task a title.";
    if (!form.deadline) nextErrors.deadline = "Pick a deadline.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (isEditing) {
      onUpdate(id, form);
      navigate(`/tasks/${id}`);
    } else {
      const newId = onAdd(form);
      navigate(`/tasks/${newId}`);
    }
  };

  if (notFound) {
    return (
      <div className="empty-state">
        <h3>Task not found</h3>
        <p>It may have been deleted already.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">{isEditing ? "Edit task" : "Add task"}</span>
          <h1>{isEditing ? "Update this assignment" : "Add a new assignment"}</h1>
          <p>Fill in the details below — you can always edit them later.</p>
        </div>
      </div>

      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={form.title}
            onChange={handleChange("title")}
            placeholder="e.g. Problem set 4: Integrals"
            className={errors.title ? "input-error" : ""}
          />
          {errors.title && <span className="form-error">{errors.title}</span>}
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="subject">Subject</label>
            <select id="subject" value={form.subject} onChange={handleChange("subject")}>
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="priority">Priority</label>
            <select id="priority" value={form.priority} onChange={handleChange("priority")}>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="deadline">Deadline</label>
          <input
            id="deadline"
            type="date"
            value={form.deadline}
            onChange={handleChange("deadline")}
            className={errors.deadline ? "input-error" : ""}
          />
          {errors.deadline && <span className="form-error">{errors.deadline}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="notes">Notes (optional)</label>
          <textarea
            id="notes"
            rows={4}
            value={form.notes}
            onChange={handleChange("notes")}
            placeholder="Anything worth remembering about this task..."
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditing ? "Save changes" : "Add task"}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate(isEditing ? -1 : "/tasks")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTask;