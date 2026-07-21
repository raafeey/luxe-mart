import { create } from 'zustand'

export const useUiStore = create((set) => ({
  cartCount: 0,
  setCartCount: (cartCount) => set({ cartCount }),
  bumpCart: (delta = 1) =>
    set((s) => ({ cartCount: Math.max(0, s.cartCount + delta) })),
}))
