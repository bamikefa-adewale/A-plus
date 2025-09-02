import { create } from 'zustand'

interface AdminState {
  admin: any | null
  users: any[]
  subscriptions: any[]
  stats: any
  isAuthenticated: boolean
  isLoading: boolean
  setAdmin: (admin: any) => void
  setUsers: (users: any[]) => void
  setSubscriptions: (subscriptions: any[]) => void
  setStats: (stats: any) => void
  clearAdmin: () => void
  setAuthenticated: (auth: boolean) => void
  setLoading: (loading: boolean) => void
}

export const useAdminStore = create<AdminState>((set) => ({
  admin: null,
  users: [],
  subscriptions: [],
  stats: null,
  isAuthenticated: false,
  isLoading: false,
  setAdmin: (admin) => set({ admin, isAuthenticated: !!admin }),
  setUsers: (users) => set({ users }),
  setSubscriptions: (subscriptions) => set({ subscriptions }),
  setStats: (stats) => set({ stats }),
  clearAdmin: () => set({ admin: null, isAuthenticated: false }),
  setAuthenticated: (auth) => set({ isAuthenticated: auth }),
  setLoading: (loading) => set({ isLoading: loading }),
}))
