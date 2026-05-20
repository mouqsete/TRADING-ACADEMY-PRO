import { createClient } from '@/lib/supabase/server';
import type { TradePlan } from '@/types';

export async function getTradePlans(userId: string): Promise<TradePlan[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('trade_plans')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  return (data as TradePlan[]) || [];
}

export async function getTradePlan(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from('trade_plans')
    .select('*')
    .eq('id', id)
    .single();
  return data;
}

export async function createTradePlan(
  data: Omit<TradePlan, 'id' | 'created_at'>
) {
  const supabase = await createClient();
  const { error } = await supabase.from('trade_plans').insert(data);
  if (error) throw error;
}

export async function deleteTradePlan(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from('trade_plans').delete().eq('id', id);
  if (error) throw error;
}
