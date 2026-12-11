import { supabase } from "@/lib/db";
import { revalidatePath } from "next/cache";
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
  if (
    !headline ||
    !summary ||
    !keys ||
    !content ||
    !imageUrl ||
    !status ||
    !releaseDate ||
    !topicTag
  ) {
    console.log({ success: false, message: "All fields are required." });
  }
  try {
    //   await sql`
    //   INSERT INTO alert_recipients (client_id, recipient_name, phone_number, is_enabled, branch_id)
    //   VALUES (1, ${manager}, ${phone}, true, ${branch})
    // `;
    const { error } = await supabase.from("zen_content").insert({
      headline: headline,
      summary: summary,
      keys: keys,
      content: content,
      imageUrl: imageUrl,
      status: status,
      releaseDate: releaseDate,
      topicTag: topicTag
    });
    revalidatePath("/");
    redirect("/");
  } catch (error: any) {
    return {
      success: false,
      message: "Failed to save data. Check that the code exists.",
    };
  }
}
