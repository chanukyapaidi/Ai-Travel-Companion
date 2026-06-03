import { create } from 'zustand';
export const useAuthStore = create((set) => ({
    user: null,
    token: localStorage.getItem('token'),
    isLoading: false,
    error: null,
    setUser: (user) => set({ user }),
    setToken: (token) => {
        if (token) {
            localStorage.setItem('token', token);
        }
        else {
            localStorage.removeItem('token');
        }
        set({ token });
    },
    setLoading: (loading) => set({ isLoading: loading }),
    setError: (error) => set({ error }),
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({ user: null, token: null });
    },
    reset: () => set({ user: null, token: null, isLoading: false, error: null }),
}));
export const useUIStore = create((set) => ({
    theme: localStorage.getItem('theme') || 'light',
    sidebarOpen: true,
    setTheme: (theme) => {
        localStorage.setItem('theme', theme);
        set({ theme });
    },
    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    toggleTheme: () => set((state) => {
        const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', nextTheme);
        return { theme: nextTheme };
    }),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
