import React, { useMemo } from "react";
import { SUBJECTS } from "../../data/tasks";
import "./Progress.css";

function Progress({ tasks }) {
  const overall = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "completed").length;
    return { total, completed, pct: total ? Math.round((completed / total) * 100) : 0 };
  }, [tasks]);

  const bySubject = useMemo(() => {
    return SUBJECTS.map((subject) => {
      const subjectTasks = tasks.filter((t) => t.subject === subject);
      const completed = subjectTasks.filter((t) => t.status === "completed").length;
      const total = subjectTasks.length;
      return {
        subject,
        total,
        completed,
        pct: total ? Math.round((completed / total) * 100) : 0,
      };
    }).filter((row) => row.total > 0);
  }, [tasks]);

  const byPriority = useMemo(() => {
    return tasks.reduce(
      (acc, task) => {
        acc[task.priority] = (acc[task.priority] || 0) + 1;
        return acc;
      },
      { High: 0, Medium: 0, Low: 0 }
    );
  }, [tasks]);

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">Progress</span>
          <h1>How the term is going</h1>
          <p>A subject-by-subject look at what's finished and what's left.</p>
        </div>
      </div>

      <div className="progress-overview">
        <div className="progress-ring-wrap">
          <div
            className="progress-ring"
            style={{
              background: `conic-gradient(var(--color-sage) ${overall.pct * 3.6}deg, var(--color-border) 0deg)`,
            }}
          >
            <div className="progress-ring-center">
              <span className="progress-ring-value">{overall.pct}%</span>
              <span className="progress-ring-label">complete</span>
            </div>
          </div>
        </div>
        <div className="progress-overview-text">
          <p className="progress-overview-figure">
            {overall.completed} of {overall.total} tasks completed
          </p>
          <div className="priority-breakdown">
            {Object.entries(byPriority).map(([priority, count]) => (
              <span key={priority} className="priority-pill">
                {priority}: {count}
              </span>
            ))}
          </div>
        </div>
      </div>

      <h2 className="progress-section-title">By subject</h2>

      {bySubject.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks yet</h3>
          <p>Add a task to start tracking progress by subject.</p>
        </div>
      ) : (
        <div className="subject-list">
          {bySubject.map((row) => (
            <div key={row.subject} className="subject-row">
              <div className="subject-row-header">
                <span className="subject-name">{row.subject}</span>
                <span className="subject-fraction">
                  {row.completed}/{row.total}
                </span>
              </div>
              <div className="subject-bar-track">
                <div className="subject-bar-fill" style={{ width: `${row.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Progress;
