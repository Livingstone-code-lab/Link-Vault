"use client";

import { Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";


export default function SuccessMessage({}) {

    const [showMessage, setShowMessage] = useState(true);

    const router = useRouter();

    useEffect(() => {
      const timer = setTimeout(() => {
        setShowMessage(false);

        router.replace("/");
      }, 2500);

     return () => clearTimeout(timer);
    }, [router]);


    return (
        <div className="w-full">
            {showMessage === true && (
                 <div className="mb-6 flex items-center gap-3 rounded-lg border border-[#D5E3D5] bg-[#F0F5EF] px-4 py-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E0EBDD]">
                       <Check size={17} className="text-[#405C49]" />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-[#344B3B]">Bookmark added successfully!</p>
                      <p className="mt-0.5 text-xs text-[#718071]">Your new link is now saved in your library.</p>
                    </div>
                </div>
            )}
        </div>
    );
}