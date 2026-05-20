import { createClient } from '@/lib/supabase/server';
import type { GlossaryTerm } from '@/types';

export async function getGlossaryTerms(): Promise<GlossaryTerm[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('glossary_terms')
    .select('*')
    .order('term', { ascending: true });
  return (data as GlossaryTerm[]) || [];
}

export async function getGlossaryTermsByDifficulty(
  difficulty: number
): Promise<GlossaryTerm[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('glossary_terms')
    .select('*')
    .eq('difficulty', difficulty)
    .order('term');
  return (data as GlossaryTerm[]) || [];
}

export async function searchGlossaryTerms(query: string): Promise<GlossaryTerm[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('glossary_terms')
    .select('*')
    .or(`term.ilike.%${query}%,definition.ilike.%${query}%`)
    .order('term');
  return (data as GlossaryTerm[]) || [];
}
