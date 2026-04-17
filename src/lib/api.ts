import { Book, OpenLibrarySearchResponse } from "@/types/book";

const BASE_URL = "https://openlibrary.org";

function getCoverUrl(coverId?: number): string | null {
  if (!coverId) return null;
  return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
}

function extractSummary(
  firstSentence?: string | { value: string },
): string | null {
  if (!firstSentence) return null;
  if (typeof firstSentence === "string") return firstSentence;
  return firstSentence.value ?? null;
}

export const PAGE_SIZE = 10;
const MAX_PAGES = 100; // Open Library caps useful results at 1000

export interface SearchResult {
  books: Book[];
  totalResults: number;
  totalPages: number;
}

export async function searchBooks(
  query: string,
  page: number = 1,
): Promise<SearchResult> {
  if (!query.trim()) return { books: [], totalResults: 0, totalPages: 0 };

  const url = new URL(`${BASE_URL}/search.json`);
  url.searchParams.set("title", query.trim());
  url.searchParams.set("limit", String(PAGE_SIZE));
  url.searchParams.set("offset", String((page - 1) * PAGE_SIZE));
  url.searchParams.set(
    "fields",
    "key,title,author_name,cover_i,first_sentence,first_publish_year",
  );

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`Open Library API error: ${res.status}`);

  const data: OpenLibrarySearchResponse = await res.json();

  const totalResults = data.numFound;
  const totalPages = Math.min(Math.ceil(totalResults / PAGE_SIZE), MAX_PAGES);

  const books = data.docs.map((doc) => ({
    key: doc.key,
    title: doc.title,
    authors: doc.author_name ?? ["Unknown author"],
    coverUrl: getCoverUrl(doc.cover_i),
    summary: extractSummary(doc.first_sentence),
    firstPublishYear: doc.first_publish_year ?? null,
  }));

  return { books, totalResults, totalPages };
}
