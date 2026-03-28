import { createContext, useContext, useState } from "react";

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [sessions, setSessions] = useState([
    {
      id: "demo-1",
      topicName: "Binary Trees & Graph Traversal",
      subject: "DSA",
      duration: 90,
      priority: "High",
      date: new Date().toISOString().split("T")[0],
      isCompleted: false,
    },
    {
      id: "demo-2",
      topicName: "React Query & State Patterns",
      subject: "Web Dev",
      duration: 60,
      priority: "Medium",
      date: new Date().toISOString().split("T")[0],
      isCompleted: true,
    },
  ]);

  const addSession = (sessionData) => {
    const newSession = {
      ...sessionData,
      id: crypto.randomUUID(),
      isCompleted: false,
    };
    setSessions((prev) => [newSession, ...prev]);
  };

  const deleteSession = (id) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const toggleSessionComplete = (id) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isCompleted: !s.isCompleted } : s))
    );
  };

  return (
    <SessionContext.Provider value={{ sessions, addSession, deleteSession, toggleSessionComplete }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
