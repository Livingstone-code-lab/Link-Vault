"use server";

import { z , ZodError } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { sql } from "./db";


export async function createBookmark(formData) {

    try {
   
    const bookmarkSchema = z.object({
       title: z.string().min(1, "Title is required"),
       url: z.url("Invalid url").min(1, "URL is required"),
       category: z.enum(["Development", "Design", "Learning", "Inspiration"], {
         message: "Invalid category"
       }),
       notes: z.string().optional()
    });

    const validateData = bookmarkSchema.parse({
       title: formData.get("title"),
       url: formData.get("url"),
       category: formData.get("category"),
       notes: formData.get("notes"), 
    });


    await sql`
        INSERT INTO bookmarks (title, url, category, notes)
        VALUES(${validateData.title}, ${validateData.url}, ${validateData.category}, ${validateData.notes})
    `;

    } catch (error) {
        console.error("createBookmark failed:", error);

       if (error instanceof ZodError) {
          return {
             errors: z.treeifyError(error),
          };
       }
       return {
           errors: {
              message: "Something went wrong. Unable to add bookmark."
           }
       };
    }


    redirect("/?success=true");
}



export async function deleteBookmark(id) {

   await sql`
      DELETE FROM bookmarks
      where id = ${id}
   `;

   revalidatePath("/");
}



export async function deleteBookmarkCard(id) {
 
   await sql`
      DELETE FROM bookmarks
      WHERE id = ${id}
   `;

   revalidatePath("/");
   redirect("/");
}