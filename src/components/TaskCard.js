import React from "react";
import { Link } from "react-router-dom";
import { deadlineLabel, formatDeadline, urgencyOf } from "../utils";
import "./TaskCard.css";

const PRIORITY_CLASS = {
  High: "chip-coral",
  Medium: "chip-slate",
  Low: "chip-sage",
};

// Reusable card used on the Dashboard, Tasks list, and anywhere a task needs
// to be summarized. `compact` trims it down for dense lists (e.g. Dashboard).
function TaskCard({ task, onToggle, onDelete, compact = false }) {
  const urgency = urgencyOf(task);

  return (
    <article className={`task-card ${task.status === "completed" ? "task-card-done" : ""}`}>
      <button
        type="button"
        className="task-check"
        aria-label={task.status === "completed" ? "Mark as pending" : "Mark as completed"}
        onClick={() => onToggle(task.id)}
      >
        {task.status === "completed" ? "✓" : ""}
      </button>

      <div className="task-body">
        <Link to={`/tasks/${task.id}`} className="task-title">
          {task.title}
        </Link>
        <div className="task-meta">
          <span className="chip chip-outline">{task.subject}</span>
          <span className={`chip ${PRIORITY_CLASS[task.priority] || "chip-slate"}`}>
            {task.priority}
          </span>
        </div>
        {!compact && task.notes && <p className="task-notes">{task.notes}</p>}
      </div>

      <div className={`due-stamp due-stamp-${urgency}`} title={task.deadline}>
        <span className="due-stamp-date">{formatDeadline(task.deadline)}</span>
        <span className="due-stamp-label">{deadlineLabel(task)}</span>
      </div>

      {onDelete && (
        <button
          type="button"
          className="task-delete"
          aria-label="Delete task"
          onClick={() => onDelete(task.id)}
        >
          ×
        </button>
      )}
    </article>
  );
}

export default TaskCard;
