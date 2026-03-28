import { useSession } from "../context/SessionContext";
import { Timer, CheckCheck, BookMarked, ListFilter } from "lucide-react";

const SUBJECTS = ["All", "DSA", "Web Dev", "DBMS", "OS", "Other"];

export default function DashboardStats({ filter, onFilterChange }) {
  const { sessions } = useSession();

  const total = sessions.length;
  const completedSessions = sessions.filter((s) => s.isCompleted);
  const completed = completedSessions.length;
  const totalMins = completedSessions.reduce((acc, s) => acc + s.duration, 0);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  const totalLabel = hrs > 0 ? `${hrs}h ${mins > 0 ? `${mins}m` : ""}`.trim() : `${mins}m`;

  const stats = [
    {
      icon: <BookMarked size={16} className="text-amber-600" />,
      bg: "bg-amber-50",
      label: "Total Sessions",
      value: total,
    },
    {
      icon: <Timer size={16} className="text-sky-600" />,
      bg: "bg-sky-50",
      label: "Total Study Time",
      value: totalMins === 0 ? "—" : totalLabel,
    },
    {
      icon: <CheckCheck size={16} className="text-emerald-600" />,
      bg: "bg-emerald-50",
      label: "Completed",
      value: `${completed} / ${total}`,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Stat Cards */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 flex flex-col gap-2">
            <div className={`w-8 h-8 rounded-xl ${s.bg} flex items-center justify-center`}>
              {s.icon}
            </div>
            <div>
              <p className="text-xl font-bold text-stone-800">{s.value}</p>
              <p className="text-xs text-stone-400">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Row */}
      <div className="flex items-center gap-2">
        <ListFilter size={14} className="text-stone-400 flex-shrink-0" />
        <div className="flex flex-wrap gap-1.5">
          {SUBJECTS.map((sub) => (
            <button
              key={sub}
              onClick={() => onFilterChange(sub)}
              className={`text-xs font-semibold px-3 py-1 rounded-full border transition-all ${
                filter === sub
                  ? "bg-stone-900 text-white border-stone-900"
                  : "bg-white text-stone-500 border-stone-200 hover:border-stone-400"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
