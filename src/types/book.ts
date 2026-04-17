export interface Book {
  key: string; // e.g. "/works/OL12345W"
  title: string;
  authors: string[];
  coverUrl: string | null;
  summary: string | null;
  firstPublishYear: number | null;
}

/** Raw shape returned by Open Library /search.json */
export interface OpenLibraryDoc {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
  first_sentence?: string | { value: string };
  first_publish_year?: number;
}

export interface OpenLibrarySearchResponse {
  numFound: number;
  docs: OpenLibraryDoc[];
}
