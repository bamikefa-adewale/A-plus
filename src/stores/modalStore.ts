import { create } from 'zustand'

export type ModalType = 'pricing' | 'subscription' | 'admin' | 'user'

interface ModalState {
  activeModal: ModalType | null
  modal: any
  openModal: (type: ModalType) => void
  closeModal: () => void
  onConfirm: (data: any) => void
  onCancel: () => void
}

export const useModalStore = create<ModalState>((set) => ({
  activeModal: null,
  modal: null,
  openModal: (type) => set({ activeModal: type }),
  closeModal: () => set({ activeModal: null }),
  onConfirm: (data) => set({ modal: data }),
  onCancel: () => set({ modal: null }),
}))
