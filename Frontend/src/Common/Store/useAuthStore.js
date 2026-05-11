import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
    persist(
        (set) => ({
            isLoggedIn: false,
            user: null,
            bookmarks: [],
            login: (userData) => set({ isLoggedIn: true, user: userData }),
            logout: () => set({ isLoggedIn: false, user: null, bookmarks: [] }),
            updateUser: (userData) => set({ user: userData }),
            addBookmark: (book) => set((state) => ({
                bookmarks: state.bookmarks.find((b) => b.isbn === book.isbn)
                    ? state.bookmarks
                    : [...state.bookmarks, book]
            })),
            removeBookmark: (isbn) => set((state) => ({
                bookmarks: state.bookmarks.filter((b) => b.isbn !== isbn)
            })),
        }),
        { name: "auth-storage" }
    )
);

export default useAuthStore;
