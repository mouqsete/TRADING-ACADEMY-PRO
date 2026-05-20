"use server"

import { createClient } from "@/lib/supabase/server"

export async function getGlossaryTerms() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("glossary_terms")
    .select("*")
    .order("term", { ascending: true })

  if (error) return { success: false, error: error.message }
  return { success: true, data }
}

export async function searchGlossaryTerms(query: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("glossary_terms")
    .select("*")
    .ilike("term", `%${query}%`)
    .order("term", { ascending: true })

  if (error) return { success: false, error: error.message }
  return { success: true, data }
}
