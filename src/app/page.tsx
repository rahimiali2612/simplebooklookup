"use client";

import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { Search } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import BookList from "@/components/BookList";
import Pagination from "@/components/Pagination";
import { searchBooks } from "@/lib/api";

export default function Home() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const handleSearch = (q: string) => {
    setQuery(q);
    setPage(1);
  };

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["books", query, page],
    queryFn: () => searchBooks(query, page),
    enabled: !!query,
    placeholderData: keepPreviousData,
  });

  const hasResults = !!data && data.books.length > 0;
  const noResults = !!data && data.books.length === 0 && !isFetching;

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 py-12">
        {/* Hero */}
        <div className="text-center">
          <h1 className="mb-2 text-3xl font-bold text-black">
            Find Your Next Book
          </h1>
          <p className="text-sm text-gray-400">
            Search millions of books powered by Open Library
          </p>
        </div>

        <SearchBar onSearch={handleSearch} isLoading={isFetching} />

        {isLoading && (
          <p className="animate-pulse text-sm text-gray-400">Searching…</p>
        )}

        {isError && (
          <div className="rounded-lg border border-red-800 bg-red-950 px-4 py-3 text-sm text-red-400">
            {(error as Error).message ??
              "Something went wrong. Please try again."}
          </div>
        )}

        {noResults && (
          <div className="mt-8 flex flex-col items-center gap-2 text-gray-500">
            <Search className="h-10 w-10 opacity-30" />
            <p className="text-sm">No books found for &ldquo;{query}&rdquo;</p>
          </div>
        )}

        {!query && (
          <div className="mt-8 flex flex-col items-center gap-2 text-gray-600">
            <Search className="h-12 w-12 opacity-20" />
            <p className="text-sm">Enter a title above to get started</p>
          </div>
        )}

        {hasResults && (
          <>
            <p className="self-start text-xs text-gray-500">
              {data.totalResults.toLocaleString()} result
              {data.totalResults !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
              {isFetching && (
                <span className="ml-2 animate-pulse text-indigo-400">
                  Loading…
                </span>
              )}
            </p>
            <BookList books={data.books} />
            <Pagination
              currentPage={page}
              totalPages={data.totalPages}
              onPageChange={setPage}
              isLoading={isFetching}
            />
          </>
        )}
      </div>
    </main>
  );
}
