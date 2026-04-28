import { create } from 'zustand'

interface AdminState {
  isAdmin: boolean
  setAdmin: (isAdmin: boolean) => void
}

export const useAdmin = create<AdminState>((set) => ({
  isAdmin: false,
  setAdmin: (isAdmin) => set({ isAdmin }),
}))
