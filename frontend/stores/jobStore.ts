import { create } from "zustand"

interface JobState {
  selectedJobId: string | null
  setSelectedJobId: (id: string | null) => void
}

export const useJobStore = create<JobState>((set) => ({
  selectedJobId: null,
  setSelectedJobId: (id) => set({ selectedJobId: id }),
}))


