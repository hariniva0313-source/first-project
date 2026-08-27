// Small shared helpers used across pages and components.

export function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  const diffMs = target - today;
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

// Urgency drives the stamp color on a TaskCard: overdue, due-soon, or plenty of time.
export function urgencyOf(task) {
  if (task.status === "completed") return "done";
  const d = daysUntil(task.deadline);
  if (d < 0) return "overdue";
  if (d <= 2) return "soon";
  return "clear";
}

export function formatDeadline(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function formatDeadlineLong(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

export function deadlineLabel(task) {
  if (task.status === "completed") return "Done";
  const d = daysUntil(task.deadline);
  if (d < 0) return `${Math.abs(d)}d overdue`;
  if (d === 0) return "Due today";
  if (d === 1) return "Due tomorrow";
  return `${d}d left`;
}
