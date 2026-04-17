"use client";

import { Book } from "@/types/book";
import BookCard from "@/components/BookCard";

interface BookListProps {
  books: Book[];
  savedMode?: boolean;
}

export default function BookList({ books, savedMode = false }: BookListProps) {
  if (books.length === 0) return null;

  return (
    <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
      {books.map((book) => (
        <li key={book.key}>
          <BookCard book={book} saved={savedMode} />
        </li>
      ))}
    </ul>
  );
}
