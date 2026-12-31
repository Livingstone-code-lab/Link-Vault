import { Bookmark } from "lucide-react";
import Link from "next/link";

export default function TopNavbar({}) {

    return (
        <nav className="w-full px-4 md:px-12">
            <div className="flex flex-wrap items-center justify-between gap-3 py-3">
               <div className="flex gap-2">
                  <Bookmark className="bg-lime-900 text-white w-6 h-6 rounded-md p-1" strokeWidth={1.8} />
                  <h4 className="text-black text-base">LinkVault</h4>
                </div>

                <div className="flex gap-3 items-center">
                  <p className="text-gray-500 text-xs">Library</p>

                  <div className="flex gap-2 bg-lime-900 px-3 py-2 rounded-md">
                    <p className="text-xs text-white">+</p>
                    <Link href="/addBookmark" className="text-xs text-white">
                      Add Bookmark
                    </Link>
                  </div>
                </div>
            </div>
   
            <hr className="border-gray-200" />
        </nav>
    );
}