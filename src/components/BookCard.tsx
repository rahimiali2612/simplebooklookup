"use client";

import Image from "next/image";
import { BookmarkPlus, BookmarkCheck, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { Book } from "@/types/book";
import { useSavedBooksStore } from "@/store/savedBooks";

interface BookCardProps {
  book: Book;
  /** When true, shows a Remove button instead of Save */
  saved?: boolean;
}

export default function BookCard({ book, saved = false }: BookCardProps) {
  const { saveBook, removeBook, isBookSaved } = useSavedBooksStore();
  const alreadySaved = isBookSaved(book.key);

  const handleSave = () => {
    saveBook(book);
    toast.success(`"${book.title}" saved to your list!`);
  };

  const handleRemove = () => {
    removeBook(book.key);
    toast(`"${book.title}" removed from your list.`, { icon: "🗑️" });
  };

  return (
    <article className="flex gap-4 rounded-xl border border-gray-700 bg-gray-800 p-4 transition-colors hover:border-indigo-500">
      {/* Cover */}
      <div className="h-24 w-16 shrink-0 overflow-hidden rounded-md bg-gray-700">
        {book.coverUrl ? (
          <Image
            src={book.coverUrl}
            alt={`Cover of ${book.title}`}
            width={64}
            height={96}
            className="h-full w-full object-cover"
            unoptimized
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-1 text-center text-xs text-gray-500">
            No cover
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="line-clamp-2 text-sm leading-tight font-semibold text-white">
          {book.title}
        </h3>

        <p className="text-xs text-indigo-400">
          {book.authors.join(", ")}
          {book.firstPublishYear && (
            <span className="ml-2 text-gray-500">
              ({book.firstPublishYear})
            </span>
          )}
        </p>

        {book.summary && (
          <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-gray-400">
            {book.summary}
          </p>
        )}

        {/* Action */}
        <div className="mt-auto pt-2">
          {saved ? (
            <button
              onClick={handleRemove}
              className="flex items-center gap-1.5 text-xs text-red-400 transition-colors hover:text-red-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          ) : alreadySaved ? (
            <span className="flex items-center gap-1.5 text-xs text-green-400">
              <BookmarkCheck className="h-3.5 w-3.5" />
              Saved
            </span>
          ) : (
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 text-xs text-indigo-400 transition-colors hover:text-indigo-300"
            >
              <BookmarkPlus className="h-3.5 w-3.5" />
              Save to My List
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
