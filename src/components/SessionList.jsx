import { useState } from "react";
import { useSession } from "../context/SessionContext";
import SessionCard from "./SessionCard";
import DashboardStats from "./DashboardStats";
import { InboxIcon } from "lucide-react";

export default function SessionList() {
  const { sessions } = useSession();
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? sessions : sessions.filter((s) => s.subject === filter);

  return (
    <div className="space-y-5">
      <DashboardStats filter={filter} onFilterChange={setFilter} />

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center">
            <InboxIcon size={24} className="text-stone-300" />
          </div>
          <p className="text-sm font-medium text-stone-400">No sessions found</p>
          <p className="text-xs text-stone-300">
            {filter !== "All" ? `No ${filter} sessions yet.` : "Add your first study session!"}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      )}
    </div>
  );
}
