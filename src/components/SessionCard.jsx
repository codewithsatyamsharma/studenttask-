import { useSession } from "../context/SessionContext";
import { Trash2, CheckCircle2, Circle, Clock, Calendar } from "lucide-react";

const PRIORITY_STYLES = {
  High: {
    badge: "bg-red-100 text-red-700",
    dot: "bg-red-500",
    border: "border-l-red-400",
  },
  Medium: {
    badge: "bg-orange-100 text-orange-700",
    dot: "bg-orange-400",
    border: "border-l-orange-400",
  },
  Low: {
    badge: "bg-green-100 text-green-700",
    dot: "bg-green-500",
    border: "border-l-green-400",
  },
};

const SUBJECT_COLORS = {
  DSA: "bg-violet-100 text-violet-700",
  "Web Dev": "bg-sky-100 text-sky-700",
  DBMS: "bg-teal-100 text-teal-700",
  OS: "bg-fuchsia-100 text-fuchsia-700",
  Other: "bg-stone-100 text-stone-600",
};

export default function SessionCard({ session }) {
  const { deleteSession, toggleSessionComplete } = useSession();
  const { id, topicName, subject, duration, priority, date, isCompleted } = session;

  const p = PRIORITY_STYLES[priority] || PRIORITY_STYLES.Medium;
  const subjectColor = SUBJECT_COLORS[subject] || SUBJECT_COLORS.Other;

  const formattedDate = new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const hrs = Math.floor(duration / 60);
  const mins = duration % 60;
  const durationLabel = hrs > 0 ? `${hrs}h ${mins > 0 ? `${mins}m` : ""}`.trim() : `${mins}m`;

  return (
    <div
      className={`group bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md border-l-4 ${p.border} transition-all duration-200 ${
        isCompleted ? "opacity-55" : ""
      }`}
    >
      <div className="p-4 space-y-3">
        {/* Top Row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2.5 flex-1 min-w-0">
            <button
              onClick={() => toggleSessionComplete(id)}
              className="mt-0.5 flex-shrink-0 text-stone-300 hover:text-amber-500 transition-colors"
              title={isCompleted ? "Mark incomplete" : "Mark complete"}
            >
              {isCompleted ? (
                <CheckCircle2 size={18} className="text-amber-500" />
              ) : (
                <Circle size={18} />
              )}
            </button>
            <h3
              className={`font-semibold text-sm text-stone-800 leading-snug ${
                isCompleted ? "line-through text-stone-400" : ""
              }`}
            >
              {topicName}
            </h3>
          </div>
          <button
            onClick={() => deleteSession(id)}
            className="flex-shrink-0 opacity-0 group-hover:opacity-100 text-stone-300 hover:text-red-500 transition-all p-0.5"
            title="Delete session"
          >
            <Trash2 size={14} />
          </button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 pl-7">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${subjectColor}`}>
            {subject}
          </span>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${p.badge}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
            {priority}
          </span>
        </div>

        {/* Meta Row */}
        <div className="flex items-center gap-3 pl-7 text-xs text-stone-400">
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {durationLabel}
          </span>
          <span className="w-1 h-1 rounded-full bg-stone-200" />
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            {formattedDate}
          </span>
        </div>
      </div>
    </div>
  );
}
