import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import TaskCard from "../../components/TaskCard";
import { SUBJECTS, PRIORITIES } from "../../data/tasks";
import { daysUntil } from "../../utils";
import "./Tasks.css";

const STATUS_TABS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

function Tasks({ tasks, onToggle, onDelete }) {
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const [priority, setPriority] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
        const matchesSubject = subject === "all" || task.subject === subject;
        const matchesPriority = priority === "all" || task.priority === priority;
        const matchesStatus = status === "all" || task.status === status;
        return matchesSearch && matchesSubject && matchesPriority && matchesStatus;
      })
      .sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline));
  }, [tasks, search, subject, priority, status]);

  const resetFilters = () => {
    setSearch("");
    setSubject("all");
    setPriority("all");
    setStatus("all");
  };

  const hasActiveFilters = search || subject !== "all" || priority !== "all" || status !== "all";

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">Tasks</span>
          <h1>Every assignment, in one list</h1>
          <p>{filtered.length} of {tasks.length} tasks shown</p>
        </div>
        <Link to="/" className="btn btn-primary">
          + Add task
        </Link>
      </div>

      <div className="status-tabs">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            className={"status-tab" + (status === tab.value ? " status-tab-active" : "")}
            onClick={() => setStatus(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="filter-bar">
        <input
          type="text"
          className="filter-input"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="filter-select" value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="all">All subjects</option>
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select className="filter-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="all">All priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        {hasActiveFilters && (
          <button type="button" className="btn btn-ghost" onClick={resetFilters}>
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks match those filters</h3>
          <p>Try clearing a filter, or add a new task for this subject.</p>
        </div>
      ) : (
        <div className="task-list">
          {filtered.map((task) => (
            <TaskCard key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Tasks;