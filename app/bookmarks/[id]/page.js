import { notFound } from "next/navigation";
import { sql } from "@/app/lib/db";
import Link from "next/link";
import { Suspense } from "react";
import { deleteBookmarkCard } from "@/app/lib/actions";


export const metadata = {
    title: "Bookmark Details",
}


export default function Page({params}) {

  return (
      <Suspense fallback={ <p>Loading bookmark detail...</p> }>
          <BookmarkDetails params={params} />
      </Suspense>
  );
}



export async function BookmarkDetails({params}) {
        const { id } = await params;

    const result = await sql`
        SELECT * FROM bookmarks
        WHERE id = ${id}
    `;

    if (result.length === 0) {
        notFound();
    }

    const bookmark = result[0];

    const letter = bookmark?.title?.split(" ");

    const getLetter = letter?.[0];

    const useLetter = getLetter?.slice(0, 1);


    return (
         <main className="min-h-screen bg-[#faf9f6] px-6 py-14 text-[#1f2421]">
      <div className="mx-auto max-w-[660px]">
        <Link
          href="/"
          className="mb-9 inline-flex items-center gap-1.5 text-[12.5px] text-[#6b706c] no-underline hover:text-[#1f2421]"
        >
          <span>←</span>
          <span>Back to library</span>
        </Link>

        <p className="mb-3.5 text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#7c827d]">
          SAVED BOOKMARK
        </p>

        <div className="mb-3 flex items-center gap-3.5">
          <span className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[5px] bg-[#212422] font-serif text-[18px] font-medium text-[#f5f4f0]">{useLetter}</span>
          <h1 className="m-0 font-serif text-[46px] font-normal leading-[1.08] tracking-[-0.02em] text-[#161817]">{bookmark.title}</h1>
        </div>

        <div className="mb-7 flex flex-wrap items-center gap-2 text-[12.5px] text-[#6b706c]">
          <a
            href={bookmark.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#6b706c] no-underline hover:text-[#1f2421]"
          >
            <span>{bookmark.url}</span>
            <svg className="h-[11px] w-[11px]" viewBox="0 0 12 12" fill="none">
              <path
                d="M3.5 8.5L8.5 3.5M8.5 3.5H4.5M8.5 3.5V7.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <span className="text-[#9ba09c]">·</span>
          <span className="inline-flex items-center rounded-[4px] border border-[#e4e2dc] bg-[#f4f2ec] px-2 py-0.5 text-[11px] text-[#4f5450]">{bookmark.category}</span>
        </div>

        <section className="mb-6 rounded-[8px] border border-[#e8e6e0] bg-white px-8 py-7">
          <p className="mb-3.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[#7c827d]">
            SAVED NOTE
          </p>
          <p className="mb-4 font-serif text-[23px] font-normal leading-[1.38] text-[#262927]">{bookmark.notes}</p>
        </section>

        <div className="flex items-center justify-between gap-3 border-t border-[#e8e6e0] pt-[22px]">
          <a
            href={bookmark.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-[7px] rounded-[5px] border border-[#2f4538] bg-[#2f4538] px-3.5 text-[12.5px] font-medium text-[#f6f7f6] no-underline hover:bg-[#26382d]"
          >
            <svg className="h-[13px] w-[13px]" viewBox="0 0 14 14" fill="none">
              <path
                d="M4.25 9.75L9.75 4.25M9.75 4.25H5.25M9.75 4.25V8.75"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Visit Website</span>
          </a>

          <form action={deleteBookmarkCard.bind(null, id)}>
          <button
            type="submit"
            className="inline-flex h-9 cursor-pointer items-center gap-[7px] rounded-[5px] border border-[#e5dad8] bg-white px-3.5 text-[12.5px] font-medium text-[#b4534b] hover:bg-[#fdf7f7]"
          >
            <svg className="h-[13px] w-[13px]" viewBox="0 0 14 14" fill="none">
              <path
                d="M2.5 3.75H11.5M5.5 3.75V2.75C5.5 2.47386 5.72386 2.25 6 2.25H8C8.27614 2.25 8.5 2.47386 8.5 2.75V3.75M10.25 3.75L9.82 11.06C9.79 11.56 9.38 11.95 8.88 11.95H5.12C4.62 11.95 4.21 11.56 4.18 11.06L3.75 3.75M6 6.25V9.5M8 6.25V9.5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Delete Bookmark</span>
          </button>
          </form>
        </div>
      </div>
    </main>
    );
}