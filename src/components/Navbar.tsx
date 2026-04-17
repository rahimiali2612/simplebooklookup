"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Bookmark } from "lucide-react";
import { useSavedBooksStore } from "@/store/savedBooks";

export default function Navbar() {
  const pathname = usePathname();
  const count = useSavedBooksStore((s) => s.savedBooks.length);

  const linkClass = (href: string) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      pathname === href
        ? "bg-indigo-600 text-white"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-800 bg-gray-900">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <span className="flex items-center gap-2 text-lg font-bold tracking-tight text-white">
          <BookOpen className="h-5 w-5 text-indigo-400" />
          BookLookup
        </span>

        <div className="flex items-center gap-2">
          <Link href="/" className={linkClass("/")}>
            <BookOpen className="h-4 w-4" />
            Search
          </Link>

          <Link href="/saved" className={linkClass("/saved")}>
            <Bookmark className="h-4 w-4" />
            My List
            {count > 0 && (
              <span className="ml-1 rounded-full bg-indigo-500 px-1.5 py-0.5 text-xs leading-none text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
