import MyBookmarks from "./renderBokmarks/MyBookmarks";
import { sql } from "./lib/db";
import { Suspense } from "react";
import SuccessMessage from "./renderBokmarks/SuccessMessage";

export const metadata = {
   title: "Home",
}

export default async function Home({searchParams}) {
  
  return (
     <Suspense fallback={<p>Loading bookmarks...</p>}>
       <BookmarkHome searchParams={searchParams} />
     </Suspense>
  );
}


export async function BookmarkHome({searchParams}) {
   
    const getBookmarks = await sql`
      SELECT * FROM bookmarks
      ORDER BY created_at DESC;
  `;

  const params = await searchParams;

  return (
    <div className="w-full max-w-5xl mx-auto pt-12 pb-10">

  {/* Hero section */}
  <div className="mb-3">

     {params.success === "true" && (
        <SuccessMessage />
     )}

    <p className="text-[10px] font-semibold tracking-[0.18em] text-gray-500 uppercase mb-3">
      <span className="inline-block w-4 border-t border-gray-400 mr-2 align-middle"></span>
      Your personal link library
    </p>

    <h1 className="font-serif text-4xl md:text-6xl tracking-tight text-[#24241F]">
      Your corner of the <span className="italic text-[#405C49]">internet.</span>
    </h1>
  </div>

  <p className="text-sm text-gray-500 mb-8">
    Save the good stuff. Find it again when you need it.
  </p>

  {/* Search and categories */}
  <div className="w-full mb-8">
     <MyBookmarks getBookmarks={getBookmarks} />
  </div>

</div>
  );
}