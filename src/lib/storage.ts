import { createStore, get, set, del } from "idb-keyval";
import { StateStorage } from "zustand/middleware";

const bookStore = createStore("simplebooklookup", "saved-books");

/**
 * Zustand storage adapter backed by IndexedDB via idb-keyval.
 * This is the web equivalent of MMKV — persistent, high-performance key-value storage.
 */
export const idbStorage: StateStorage = {
  getItem: async (name) => {
    const value = await get<string>(name, bookStore);
    return value ?? null;
  },
  setItem: async (name, value) => {
    await set(name, value, bookStore);
  },
  removeItem: async (name) => {
    await del(name, bookStore);
  },
};
