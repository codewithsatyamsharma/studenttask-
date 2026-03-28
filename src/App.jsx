import { SessionProvider } from "./context/SessionContext";
import SessionForm from "./components/SessionForm";
import SessionList from "./components/SessionList";
import { GraduationCap } from "lucide-react";

export default function App() {
  return (
    <SessionProvider>
      <div className="min-h-screen bg-stone-50 font-sans">
        {/* Header */}
        <header className="bg-white border-b border-stone-100 shadow-sm sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-stone-900 flex items-center justify-center">
              <GraduationCap size={18} className="text-amber-400" />
            </div>
            <div>
              <h1 className="font-bold text-stone-900 leading-none tracking-tight">
                Study Planner
              </h1>
              <p className="text-xs text-stone-400">Plan • Track • Complete</p>
            </div>
          </div>
        </header>

        {/* Main layout */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6 items-start">
            {/* Left: Form */}
            <div className="lg:sticky lg:top-24">
              <SessionForm />
            </div>

            {/* Right: List */}
            <div>
              <SessionList />
            </div>
          </div>
        </main>
      </div>
    </SessionProvider>
  );
}
