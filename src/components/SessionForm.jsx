import { useForm } from "react-hook-form";
import { useSession } from "../context/SessionContext";
import { BookOpen, Clock, Tag, Flag, Calendar, Plus } from "lucide-react";

const SUBJECTS = ["DSA", "Web Dev", "DBMS", "OS", "Other"];
const PRIORITIES = ["Low", "Medium", "High"];

export default function SessionForm() {
  const { addSession } = useSession();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    defaultValues: {
      topicName: "",
      subject: "DSA",
      duration: 30,
      priority: "Medium",
      date: new Date().toISOString().split("T")[0],
    },
  });

  const onSubmit = (data) => {
    addSession({ ...data, duration: Number(data.duration) });
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 space-y-5"
    >
      <div className="flex items-center gap-3 pb-2 border-b border-stone-100">
        <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center">
          <BookOpen size={18} className="text-amber-600" />
        </div>
        <div>
          <h2 className="font-semibold text-stone-800 text-sm tracking-wide uppercase">New Session</h2>
          <p className="text-xs text-stone-400">Plan your next study block</p>
        </div>
      </div>

      {/* Topic Name */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
          <Tag size={11} /> Topic Name
        </label>
        <input
          {...register("topicName", { required: "Topic name is required" })}
          placeholder="e.g. Binary Search Trees"
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-stone-800 placeholder-stone-300 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all ${
            errors.topicName ? "border-red-300" : "border-stone-200"
          }`}
        />
        {errors.topicName && (
          <p className="text-xs text-red-500">{errors.topicName.message}</p>
        )}
      </div>

      {/* Subject + Priority Row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen size={11} /> Subject
          </label>
          <select
            {...register("subject")}
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm text-stone-800 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all appearance-none cursor-pointer"
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
            <Flag size={11} /> Priority
          </label>
          <select
            {...register("priority")}
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm text-stone-800 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all appearance-none cursor-pointer"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Duration + Date Row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
            <Clock size={11} /> Duration (mins)
          </label>
          <input
            type="number"
            {...register("duration", {
              required: "Duration is required",
              min: { value: 10, message: "Minimum 10 minutes" },
            })}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-stone-800 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all ${
              errors.duration ? "border-red-300" : "border-stone-200"
            }`}
          />
          {errors.duration && (
            <p className="text-xs text-red-500">{errors.duration.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
            <Calendar size={11} /> Date
          </label>
          <input
            type="date"
            {...register("date", { required: "Date is required" })}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-stone-800 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all ${
              errors.date ? "border-red-300" : "border-stone-200"
            }`}
          />
          {errors.date && (
            <p className="text-xs text-red-500">{errors.date.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-stone-900 hover:bg-amber-600 text-white text-sm font-semibold py-3 rounded-xl transition-all duration-200 active:scale-[0.98]"
      >
        <Plus size={16} />
        Add Session
      </button>
    </form>
  );
}
