import { create } from 'zustand'

type Theme = 'light' | 'dark'

type UiState = {
  theme: Theme
  commandOpen: boolean
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  setCommandOpen: (open: boolean) => void
}

const initialTheme = (localStorage.getItem('theme') as Theme | null) ?? 'light'
document.documentElement.classList.toggle('dark', initialTheme === 'dark')

export const useUiStore = create<UiState>((set, get) => ({
  theme: initialTheme,
  commandOpen: false,
  setTheme: (theme) => {
    localStorage.setItem('theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
    set({ theme })
  },
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    get().setTheme(next)
  },
  setCommandOpen: (commandOpen) => set({ commandOpen }),
}))
