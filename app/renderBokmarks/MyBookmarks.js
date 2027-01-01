"use client";

import RenderBookmarks from "./RenderBookmarks";
import { useState, useEffect, useMemo } from "react";
import { SearchX, Bookmark } from "lucide-react";
import Link from "next/link";


export default function MyBookmarks({getBookmarks}) {

    const [searchInput, setSearchInput] = useState("");  // stores the text the user types 

    const [debouncedSearchInput, setDebouncedSearchInput] = useState("");  // stores the delayed search text.

    const [filter, setFilter] = useState("All");

    useEffect(() => {
     const timer = setTimeout(() => {
        setDebouncedSearchInput(searchInput);
      }, 300);

      return () => clearTimeout(timer);
    }, [searchInput]);


    const searchedBookmark = useMemo(() => {
        return getBookmarks.filter(item => 
            item.title?.toLowerCase().includes(debouncedSearchInput.toLowerCase()) || 
            item.url?.toLowerCase().includes(debouncedSearchInput.toLowerCase()) || 
            item.notes?.toLowerCase().includes(debouncedSearchInput.toLowerCase())
        );
    }, [debouncedSearchInput, getBookmarks]);


    let filteredBookmarks;

    if (filter === "Development") {
        filteredBookmarks = searchedBookmark.filter(item => item.category === "Development");
    } else if (filter === "Design") {
        filteredBookmarks = searchedBookmark.filter(item => item.category === "Design");
    } else if (filter === "Learning") {
        filteredBookmarks = searchedBookmark.filter(item => item.category === "Learning");
    } else if (filter === "Inspiration") {
        filteredBookmarks = searchedBookmark.filter(item => item.category === "Inspiration");
    } else {
        filteredBookmarks = searchedBookmark;
    }



return (
 <div className="w-full flex flex-col gap-4">
    <input
      value={searchInput}
      onChange={(e) => setSearchInput(e.target.value)}
      type="text"
      placeholder="⌕  Search titles, URLs, or notes"
      className="w-full border border-[#E8E6DF] bg-white rounded-lg px-4 py-3 text-sm outline-none focus:border-[#405C49] placeholder:text-gray-400"
    />

    <div className="flex flex-nowrap items-center gap-2 mt-3 overflow-x-auto shrink-0">

      <button value="All" onClick={(e) => setFilter(e.target.value)} className={`border border-[#E8E6DF] ${filter === "All" ? "bg-gray-300 text-gray-600" : "text-gray-600"} px-3 py-1.5 rounded-full text-xs hover:bg-[#E7EDE5]`}>
        All
      </button>

      <button value="Development" onClick={(e) => setFilter(e.target.value)} className={`border border-[#E8E6DF] ${filter === "Development" ? "bg-gray-300 text-gray-600" : "text-gray-600"} px-3 py-1.5 rounded-full text-xs hover:bg-[#E7EDE5]`}>
        Development
      </button>

      <button value="Design" onClick={(e) => setFilter(e.target.value)} className={`border border-[#E8E6DF] ${filter === "Design" ? "bg-gray-300 text-gray-600" : "text-gray-600"} px-3 py-1.5 rounded-full text-xs hover:bg-[#E7EDE5]`}>
        Design
      </button>

      <button value="Learning" onClick={(e) => setFilter(e.target.value)} className={`border border-[#E8E6DF] ${filter === "Learning" ? "bg-gray-300 text-gray-600" : "text-gray-600"} px-3 py-1.5 rounded-full text-xs hover:bg-[#E7EDE5]`}>
        Learning
      </button>

      <button value="Inspiration" onClick={(e) => setFilter(e.target.value)} className={`border border-[#E8E6DF] ${filter === "Inspiration" ? "bg-gray-300 text-gray-600" : "text-gray-600"} px-3 py-1.5 rounded-full text-xs hover:bg-[#E7EDE5]`}>
        Inspiration
      </button>

    </div>

    <section>

    <div className="flex justify-between items-center mb-4">
      <h2 className="font-serif text-2xl text-[#24241F]">
        Saved bookmarks
      </h2>

      <p className="text-xs text-gray-500">{filteredBookmarks.length || 0} bookmarks</p>
    </div>

    {/* Bookmark cards grid */}
    <div className="w-full min-w-0">
      {getBookmarks.length === 0 ? (
           <div className="col-span-full flex flex-col justify-center items-center text-center py-16 px-4 border border-dashed border-[#E8E6DF] rounded-xl bg-white/50">
               <Bookmark size={28} className="text-[#405C49] mb-3" />

              <p className="text-sm font-medium text-[#24241F]">Your library is still empty</p>

              <p className="text-xs text-gray-500 mt-1">Start building your personal link library by saving your first bookmark.</p>

              <Link href="/addBookmark" className="mt-4 text-xs font-medium text-[#405C49] hover:underline">Add your first bookmark →</Link>
           </div>
      ) : (
         filteredBookmarks.length === 0 ? (
          <div className="col-span-full flex flex-col justify-center items-center text-center py-16 px-4 border border-dashed border-[#E8E6DF] rounded-xl bg-white/50">
             <SearchX size={28} className="text-[#9A9A8F] mb-3" />

            <p className="text-sm font-medium text-[#24241F]">No bookmarks found</p>

            <p className="text-xs text-gray-500 mt-1">Try another search or category.</p></div>
      ) : (
        <div className="grid min-w-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
           {filteredBookmarks.map(item => (
              <RenderBookmarks
                key={item.id}
                id={item.id}
                title={item.title}
                url={item.url}
                category={item.category}
                notes={item.notes}
                created_at={item.created_at}
              />
          ))}            
        </div>
      ))}
    </div>

  </section>

 </div>
);
}