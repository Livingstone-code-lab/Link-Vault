"use client";

import Link from "next/link";
import { ArrowLeft, Bookmark } from "lucide-react";
import { useState, useEffect } from "react";
import { createBookmark } from "../lib/actions";

export default function AddBookmark() {

   const [error, setError] = useState(null);

   const [generalError, setGeneralError] = useState("");

   const [isPending, setIsPending] = useState(false);

   async function handleSubmit(formData) {
      setError(null);
      setGeneralError("");
      setIsPending(true);

      try {
         
        const result = await createBookmark(formData);

        if (result?.errors?.properties) {
            setError({
               title: result?.errors?.properties?.title?.errors?.[0],
               url: result?.errors?.properties?.url?.errors?.[0],
               category: result?.errors?.properties?.category?.errors?.[0],
               notes: result?.errors?.properties?.notes?.errors?.[0]
            });
        } else if (result?.errors?.message) {
            setGeneralError(result.errors.message);
        } else {
            setError(null);
        }
      } catch (error) {
         setGeneralError("Something went wrong. please try again.");
      } finally {
        setIsPending(false);
      }
   }



   useEffect(() => {
     const timer = setTimeout(() => {
       setError(null);
       setGeneralError("");
     }, 2500);

     return () => clearTimeout(timer);
   }, [error, generalError]);



  return (
    <div className="w-full max-w-xl mx-auto pt-8 pb-16">

      {/* Back navigation */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs text-gray-600 hover:text-[#405C49] mb-7"
      >
        <ArrowLeft size={14} strokeWidth={1.8} />
        Back to library
      </Link>

      {/* Page heading */}
      <div className="mb-7">
        <p className="text-[10px] font-semibold tracking-[0.18em] text-gray-600 uppercase mb-2">
          New entry
        </p>

        <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-[#24241F]">
          Add a bookmark
        </h1>

        <p className="text-sm text-gray-500 mt-3">
          Give a good link a place in your library.
        </p>
      </div>

      {/* Bookmark form */}
      <form action={handleSubmit} className="w-full flex flex-col gap-4">

        {/* Website title */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="title"
            className="text-xs font-semibold text-[#34342F]"
          >
            Website title
          </label>

          <input
            id="title"
            name="title"
            type="text"
            placeholder="e.g. Web Accessibility Initiative"
            className={`w-full bg-white border border-[#E8E6DF] ${error?.title ? "border-red-600" : ""} rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#405C49] placeholder:text-gray-400`}
          />

          {error?.title && <p className="text-xs text-red-600">{error.title}</p>}
        </div>

        {/* Website URL */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="url"
            className="text-xs font-semibold text-[#34342F]"
          >
            URL
          </label>

          <input
            id="url"
            name="url"
            type="url"
            placeholder="https://example.com"
            className={`w-full bg-white border border-[#E8E6DF] ${error?.url ? "border-red-600" : ""} rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#405C49] placeholder:text-gray-400`}
          />

          {error?.url && <p className="text-xs text-red-600">{error.url}</p>}
        </div>

        {/* Category */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="category"
            className="text-xs font-semibold text-[#34342F]"
          >
            Category
          </label>

          <select
            id="category"
            name="category"
            defaultValue=""
            className={`w-full bg-white border border-[#E8E6DF] ${error?.category ? "border-red-600" : ""} rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#405C49] placeholder:text-gray-400`}
          >
            <option value="" disabled>
              Select a category
            </option>
            <option value="Development">Development</option>
            <option value="Design">Design</option>
            <option value="Learning">Learning</option>
            <option value="Inspiration">Inspiration</option>
          </select>

          {error?.category && <p className="text-xs text-red-600">{error.category}</p>}
        </div>

        {/* Notes */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="notes"
            className="text-xs font-semibold text-[#34342F]"
          >
            Notes <span className="font-normal text-gray-400 ml-1">Optional</span>
          </label>

          <textarea
            id="notes"
            name="notes"
            rows={3}
            placeholder="Why do you want to save this website?"
            className={`w-full resize-none bg-white border border-[#E8E6DF] ${error?.notes ? "border-red-600" : ""} rounded-md px-3 py-3 text-sm outline-none focus:border-[#405C49] placeholder:text-gray-400`}
          />

          {error?.notes && <p className="text-xs text-red-600">{error.notes}</p>}
        </div>

        {/* Save button */}
        <div className="flex flex-col gap-3 border-t border-[#E8E6DF] pt-4 mt-1">
            {generalError && <p className="text-xs text-red-600">{generalError}</p>}

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 bg-[#405C49] hover:bg-[#344B3B] text-white text-xs font-medium px-4 py-3 rounded-md transition-colors"
          >
            <Bookmark size={14} strokeWidth={1.8} />
            {isPending ? "Saving..." : "Save Bookmark"}
          </button>
        </div>

      </form>
    </div>
  );
}
