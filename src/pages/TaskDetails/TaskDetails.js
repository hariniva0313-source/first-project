import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { formatDeadlineLong, deadlineLabel, urgencyOf } from "../../utils";
import "./TaskDetails.css";

function TaskDetails({ tasks, onToggle, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <div className="empty-state">
        <h3>Task not found</h3>
        <p>It may have already been deleted.</p>
        <Link to="/tasks" className="btn btn-ghost" style={{ marginTop: 16 }}>
          Back to tasks
        </Link>
      </div>
    );
  }

  const urgency = urgencyOf(task);

  const handleDelete = () => {
    onDelete(task.id);
    navigate("/tasks");
  };

  return (
    <div>
      <Link to="/tasks" className="back-link">
        ← Back to tasks
      </Link>

      <div className="detail-card">
        <div className={`detail-stamp detail-stamp-${urgency}`}>
          <span className="detail-stamp-date">{formatDeadlineLong(task.deadline)}</span>
          <span className="detail-stamp-label">{deadlineLabel(task)}</span>
        </div>

        <h1 className="detail-title">{task.title}</h1>

        <div className="detail-meta">
          <span className="chip chip-outline">{task.subject}</span>
          <span className="chip chip-slate">{task.priority} priority</span>
          <span className={`chip ${task.status === "completed" ? "chip-sage" : "chip-outline"}`}>
            {task.status === "completed" ? "Completed" : "Pending"}
          </span>
        </div>

        {task.notes && (
          <div className="detail-notes">
            <h3>Notes</h3>
            <p>{task.notes}</p>
          </div>
        )}

        <div className="detail-actions">
          <button type="button" className="btn btn-primary" onClick={() => onToggle(task.id)}>
            {task.status === "completed" ? "Mark as pending" : "Mark as completed"}
          </button>
          <Link to={`/edit/${task.id}`} className="btn btn-ghost">
            Edit
          </Link>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskDetails;
