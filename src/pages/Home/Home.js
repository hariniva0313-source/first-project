import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import TaskCard from "../../components/TaskCard";
import { daysUntil } from "../../utils";
import "./Home.css";

function Home({ tasks, onToggle }) {
  const stats = useMemo(() => {
    return tasks.reduce(
      (acc, task) => {
        acc.total += 1;
        if (task.status === "completed") acc.completed += 1;
        else acc.pending += 1;
        if (task.status !== "completed" && daysUntil(task.deadline) < 0) {
          acc.overdue += 1;
        }
        return acc;
      },
      { total: 0, completed: 0, pending: 0, overdue: 0 }
    );
  }, [tasks]);

  const upcoming = useMemo(() => {
    return tasks
      .filter((t) => t.status !== "completed")
      .sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline))
      .slice(0, 4);
  }, [tasks]);

  const completionPct = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">Dashboard</span>
          <h1>What's on the desk today</h1>
          <p>A quick read on where your coursework stands.</p>
        </div>
        <Link to="/" className="btn btn-primary">
          + Add task
        </Link>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-value">{stats.pending}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.completed}</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat-card stat-card-warn">
          <span className="stat-value">{stats.overdue}</span>
          <span className="stat-label">Overdue</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{completionPct}%</span>
          <span className="stat-label">Done overall</span>
        </div>
      </div>

      <div className="section-heading">
        <h2>Coming up next</h2>
        <Link to="/tasks" className="section-link">
          View all tasks →
        </Link>
      </div>

      {upcoming.length === 0 ? (
        <div className="empty-state">
          <h3>Nothing on the horizon</h3>
          <p>You're all caught up. Add a task to start planning ahead.</p>
        </div>
      ) : (
        <div className="task-list">
          {upcoming.map((task) => (
            <TaskCard key={task.id} task={task} onToggle={onToggle} compact />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;