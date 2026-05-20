"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function getTradePlans() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { success: false, error: "Non authentifié" }

  const { data, error } = await supabase
    .from("trade_plans")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (error) return { success: false, error: error.message }
  return { success: true, data }
}

export async function createTradePlan(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { success: false, error: "Non authentifié" }

  const entry = parseFloat((formData.get("planned_entry") as string) || "0")
  const sl = parseFloat((formData.get("stop_loss") as string) || "0")
  const tp = parseFloat((formData.get("take_profit") as string) || "0")

  const risk = Math.abs(entry - sl)
  const reward = Math.abs(tp - entry)
  const riskReward = risk > 0 ? Number((reward / risk).toFixed(2)) : null

  const plan = {
    user_id: user.id,
    market: (formData.get("market") as string) || "",
    trend: (formData.get("trend") as string) || "",
    key_zone: (formData.get("key_zone") as string) || null,
    buyer_scenario: (formData.get("buyer_scenario") as string) || null,
    seller_scenario: (formData.get("seller_scenario") as string) || null,
    expected_signal: (formData.get("expected_signal") as string) || null,
    planned_entry: entry || null,
    stop_loss: sl || null,
    take_profit: tp || null,
    risk_percent: parseFloat((formData.get("risk_percent") as string) || "0") || null,
    risk_reward: riskReward,
    decision: (formData.get("decision") as string) || "",
    analysis_feedback: (formData.get("analysis_feedback") as string) || null,
  }

  const { error } = await supabase.from("trade_plans").insert([plan])
  if (error) return { success: false, error: error.message }

  revalidatePath("/(dashboard)/plan")
  return { success: true }
}

export async function deleteTradePlan(id: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { success: false, error: "Non authentifié" }

  const { error } = await supabase
    .from("trade_plans")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)

  if (error) return { success: false, error: error.message }

  revalidatePath("/(dashboard)/plan")
  return { success: true }
}
