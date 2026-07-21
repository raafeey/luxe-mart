import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import Cookies from 'js-cookie'

export const useUserStore = create(
  persist(
    (set, get) => ({
      token: Cookies.get('Token') || null,
      user: null,
      contactId: null,
      errMsg: null,

      setToken: (token) => {
        if (token) Cookies.set('Token', token, { expires: 7 })
        else Cookies.remove('Token')
        set({ token: token || null })
      },

      setUser: (user) => {
        if (user) sessionStorage.setItem('user', JSON.stringify(user))
        else sessionStorage.removeItem('user')
        set({ user })
      },

      setContactId: (contactId) => set({ contactId }),

      setErrMsg: (errMsg) => set({ errMsg }),

      isLoggedIn: () => Boolean(get().token),

      reset: () => {
        Cookies.remove('Token')
        sessionStorage.clear()
        set({ token: null, user: null, contactId: null, errMsg: null })
      },
    }),
    {
      name: 'luxe-user',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        user: state.user,
        contactId: state.contactId,
      }),
    },
  ),
)
