"use client";

import { Bookmark } from "lucide-react";
import { useSavedBooksStore } from "@/store/savedBooks";
import BookList from "@/components/BookList";

export default function SavedPage() {
  const savedBooks = useSavedBooksStore((s) => s.savedBooks);

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-12">
        <div>
          <h1 className="text-2xl font-bold text-white">My Saved Books</h1>
          <p className="mt-1 text-sm text-black">
            {savedBooks.length === 0
              ? "You haven't saved any books yet."
              : `${savedBooks.length} book${savedBooks.length !== 1 ? "s" : ""} saved`}
          </p>
        </div>

        {savedBooks.length === 0 ? (
          <div className="mt-16 flex flex-col items-center gap-3 text-gray-600">
            <Bookmark className="h-14 w-14 opacity-20" />
            <p className="text-sm">
              Search for books and hit &ldquo;Save&rdquo; to build your list.
            </p>
          </div>
        ) : (
          <BookList books={savedBooks} savedMode />
        )}
      </div>
    </main>
  );
}
