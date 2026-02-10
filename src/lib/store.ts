import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, Thread, Template } from "@/types";

interface AppState {
  // Auth
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setIsLoading: (loading: boolean) => void;

  // Threads
  threads: Thread[];
  currentThread: Thread | null;
  setThreads: (threads: Thread[]) => void;
  addThread: (thread: Thread) => void;
  updateThread: (thread: Thread) => void;
  setCurrentThread: (thread: Thread | null) => void;

  // Templates
  templates: Template[];
  setTemplates: (templates: Template[]) => void;

  // UI State
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      isLoading: true,
      setUser: (user) => set({ user }),
      setIsLoading: (loading) => set({ isLoading: loading }),

      // Threads
      threads: [],
      currentThread: null,
      setThreads: (threads) => set({ threads }),
      addThread: (thread) => set((state) => ({ threads: [thread, ...state.threads] })),
      updateThread: (thread) =>
        set((state) => ({
          threads: state.threads.map((t) => (t.id === thread.id ? thread : t)),
        })),
      setCurrentThread: (thread) => set({ currentThread: thread }),

      // Templates
      templates: [],
      setTemplates: (templates) => set({ templates }),

      // UI State
      sidebarOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      activeTab: "generate",
      setActiveTab: (tab) => set({ activeTab: tab }),
    }),
    {
      name: "viralthread-storage",
      partialize: (state) => ({
        activeTab: state.activeTab,
      }),
    }
  )
);
