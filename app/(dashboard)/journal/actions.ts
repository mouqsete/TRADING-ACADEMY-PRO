"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function getJournalEntries() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { success: false, error: "Non authentifié" }

  const { data, error } = await supabase
    .from("trading_journal")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (error) return { success: false, error: error.message }
  return { success: true, data }
}

export async function createJournalEntry(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { success: false, error: "Non authentifié" }

  const entry = {
    user_id: user.id,
    market: (formData.get("market") as string) || "",
    direction: (formData.get("direction") as string) || "",
    reason: (formData.get("reason") as string) || "",
    entry_level: parseFloat((formData.get("entry_level") as string) || "0"),
    stop_loss: parseFloat((formData.get("stop_loss") as string) || "0"),
    take_profit: parseFloat((formData.get("take_profit") as string) || "0"),
    result: (formData.get("result") as string) || "",
    emotion: (formData.get("emotion") as string) || "",
    mistakes: (formData.get("mistakes") as string) || null,
    lesson_learned: (formData.get("lesson_learned") as string) || null,
  }

  const { error } = await supabase.from("trading_journal").insert([entry])
  if (error) return { success: false, error: error.message }

  revalidatePath("/(dashboard)/journal")
  return { success: true }
}

export async function deleteJournalEntry(id: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { success: false, error: "Non authentifié" }

  const { error } = await supabase
    .from("trading_journal")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)

  if (error) return { success: false, error: error.message }

  revalidatePath("/(dashboard)/journal")
  return { success: true }
}
