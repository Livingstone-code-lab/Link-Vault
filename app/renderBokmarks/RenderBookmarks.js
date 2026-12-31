"use client";

import { Trash2 } from "lucide-react";
import Link from "next/link";
import { deleteBookmark } from "../lib/actions";

export default function RenderBookmarks({id, title, url, category, notes}) {

    const first = title.split(" ");

    const getFirst = first[0];

    const alphabet = getFirst.slice(0, 1);

    const updatedDeleteBookmark = deleteBookmark.bind(null, id);

    return (
         <div href="/bookmarks" className="bg-white border border-[#E8E6DF] rounded-xl p-4 flex flex-col gap-4">

  {/* Card header */}
  <div className="flex items-start justify-between">

    <div className="flex items-center gap-3 min-w-0">

      {/* Alphabet icon */}
      <div className="w-10 h-10 shrink-0 rounded-lg bg-black text-white flex items-center justify-center font-semibold text-1xl">
        {alphabet}
      </div>

      {/* Bookmark information */}
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#24241F] truncate">
          {title}
        </p>

        <p className="text-xs text-gray-400 truncate mt-1">
          {url}
        </p>
      </div>

    </div>

    {/* Delete button */}
    <button
      type="button"
      onClick={updatedDeleteBookmark}
      className="shrink-0 text-gray-400 hover:text-red-500 transition-colors outline-none p-1"
    >
      <Trash2 size={17} strokeWidth={1.7} />
    </button>

  </div>

  {/* Notes */}
  <p className="text-sm text-[#77776F] leading-relaxed line-clamp-2">
    {notes}
  </p>

  {/* Category */}
  <div className="flex justify-between">
    <span className="inline-flex items-center rounded-full bg-[#E7EDE5] text-[#405C49] px-2.5 py-1 text-[11px] font-medium">
      {category}
    </span>

    <div>
      <Link href={`/bookmarks/${id}`} className="underline text-xs text-blue-600">View details</Link>
    </div>
  </div>

</div>
    );
}