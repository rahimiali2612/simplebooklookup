import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Book } from "@/types/book";
import { idbStorage } from "@/lib/storage";

interface SavedBooksState {
  savedBooks: Book[];
  saveBook: (book: Book) => void;
  removeBook: (key: string) => void;
  isBookSaved: (key: string) => boolean;
}

export const useSavedBooksStore = create<SavedBooksState>()(
  persist(
    (set, get) => ({
      savedBooks: [],

      saveBook: (book) => {
        const already = get().savedBooks.some((b) => b.key === book.key);
        if (already) return;
        set((state) => ({ savedBooks: [...state.savedBooks, book] }));
      },

      removeBook: (key) => {
        set((state) => ({
          savedBooks: state.savedBooks.filter((b) => b.key !== key),
        }));
      },

      isBookSaved: (key) => get().savedBooks.some((b) => b.key === key),
    }),
    {
      name: "saved-books",
      storage: createJSONStorage(() => idbStorage),
    },
  ),
);
