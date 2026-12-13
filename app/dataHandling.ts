"use server"
import { supabase } from "@/lib/db";
import { redirect } from "next/navigation";
type ActionState = {
  error?: string;
  message?: string;
  success?: boolean;
} | null;
export async function SaveData(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const headline = (formData.get("headline") as string)?.trim();
  const summary = (formData.get("summary") as string)?.trim();
  const keys = (formData.get("keys") as string)?.trim();
  const content = (formData.get("content") as string)?.trim();
  const imageUrl = (formData.get("imageUrl") as string)?.trim();
  const status = (formData.get("status") as string)?.trim();
  const releaseDate = (formData.get("releaseDate") as string)?.trim();
  const topicTag = (formData.get("topicTag") as string)?.trim();
  console.log(headline, summary, keys, content, imageUrl, status, releaseDate, topicTag)
  if (
    !headline ||
    !summary ||
    !content ||
    !status ||
    !releaseDate ||
    !topicTag
  ) {
    console.log({ success: false, message: "All fields are required." });
    return null;
  } else {
    try {
      const { data, error } = await supabase
        .from("zen_content")
        .insert([
          {
            headline: headline,
            summary: summary,
            keys: keys,
            content: content,
            imageUrl: imageUrl,
            status: status,
            releaseDate: releaseDate,
            topicTag: topicTag,
          },
        ])
        .select();
      if (error) {
        console.error("Supabase Insert Error:", error);
        alert(`Failed to save: ${error.message}`);
      }

      console.log("Inserted row:", data);
      alert("Article saved to database!");
      redirect("/");
    } catch (error: any) {
      return {
        success: false,
        message: "Failed to save data. Check that the code exists.",
      };
    }
  }
}
