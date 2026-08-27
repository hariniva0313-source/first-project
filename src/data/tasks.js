// Initial sample records. In a real app these would come from a backend;
// here they seed localStorage the first time the app runs.

export const SUBJECTS = [
  "Mathematics",
  "Computer Science",
  "Physics",
  "History",
  "English Literature",
  "Chemistry",
];

export const PRIORITIES = ["High", "Medium", "Low"];

export const STATUSES = ["pending", "completed"];

// Helper to build a deadline relative to "today" so the sample data always
// looks current, whenever this app is opened.
const daysFromNow = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
};

const initialTasks = [
  {
    id: "t1",
    title: "Problem set 4: Integrals",
    subject: "Mathematics",
    priority: "High",
    deadline: daysFromNow(1),
    status: "pending",
    notes: "Focus on integration by parts, questions 5-12.",
    createdAt: daysFromNow(-6),
  },
  {
    id: "t2",
    title: "Read chapters 3-4, The Great Gatsby",
    subject: "English Literature",
    priority: "Medium",
    deadline: daysFromNow(3),
    status: "pending",
    notes: "Take notes on symbolism of the green light.",
    createdAt: daysFromNow(-4),
  },
  {
    id: "t3",
    title: "Lab report: Simple pendulum",
    subject: "Physics",
    priority: "High",
    deadline: daysFromNow(-1),
    status: "pending",
    notes: "Include error analysis section.",
    createdAt: daysFromNow(-8),
  },
  {
    id: "t4",
    title: "Binary search tree assignment",
    subject: "Computer Science",
    priority: "Medium",
    deadline: daysFromNow(5),
    status: "pending",
    notes: "Implement insert, delete, and in-order traversal.",
    createdAt: daysFromNow(-2),
  },
  {
    id: "t5",
    title: "Essay: Causes of WWI",
    subject: "History",
    priority: "Low",
    deadline: daysFromNow(9),
    status: "pending",
    notes: "1200 words, cite at least 3 sources.",
    createdAt: daysFromNow(-1),
  },
  {
    id: "t6",
    title: "Titration lab prep quiz",
    subject: "Chemistry",
    priority: "Medium",
    deadline: daysFromNow(-3),
    status: "completed",
    notes: "",
    createdAt: daysFromNow(-10),
  },
  {
    id: "t7",
    title: "Practice set: Derivatives",
    subject: "Mathematics",
    priority: "Low",
    deadline: daysFromNow(-5),
    status: "completed",
    notes: "",
    createdAt: daysFromNow(-12),
  },
  {
    id: "t8",
    title: "Recursion & Big-O reading",
    subject: "Computer Science",
    priority: "Low",
    deadline: daysFromNow(7),
    status: "pending",
    notes: "Chapters 6-7 of the course reader.",
    createdAt: daysFromNow(-1),
  },
];

export default initialTasks;
