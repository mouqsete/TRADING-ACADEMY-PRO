import { createClient } from '@/lib/supabase/server';
import type { JournalEntry } from '@/types';

export async function getJournalEntries(userId: string): Promise<JournalEntry[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('trading_journal')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  return (data as JournalEntry[]) || [];
}

export async function getJournalEntry(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from('trading_journal')
    .select('*')
    .eq('id', id)
    .single();
  return data;
}

export async function createJournalEntry(
  data: Omit<JournalEntry, 'id' | 'created_at'>
) {
  const supabase = await createClient();
  const { error } = await supabase.from('trading_journal').insert(data);
  if (error) throw error;
}

export async function deleteJournalEntry(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from('trading_journal').delete().eq('id', id);
  if (error) throw error;
}

export async function getJournalStats(userId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from('trading_journal')
    .select('*')
    .eq('user_id', userId);
  
  const entries = data || [];
  const total = entries.length;
  const wins = entries.filter((e) => e.result === 'win').length;
  const losses = entries.filter((e) => e.result === 'loss').length;
  const breakevens = entries.filter((e) => e.result === 'breakeven').length;
  const winRate = total > 0 ? Math.round((wins / total) * 100) : 0;
  
  const winEntries = entries.filter((e) => e.result === 'win');
  const lossEntries = entries.filter((e) => e.result === 'loss');
  
  const avgWin = winEntries.length > 0
    ? winEntries.reduce((sum, e) => sum + (e.take_profit - e.entry_level), 0) / winEntries.length
    : 0;
  const avgLoss = lossEntries.length > 0
    ? lossEntries.reduce((sum, e) => sum + (e.entry_level - e.stop_loss), 0) / lossEntries.length
    : 0;
  
  const avgRR = total > 0
    ? entries.reduce((sum, e) => {
        const risk = Math.abs(e.entry_level - e.stop_loss);
        const reward = Math.abs(e.take_profit - e.entry_level);
        return sum + (risk > 0 ? reward / risk : 0);
      }, 0) / total
    : 0;
  
  return {
    totalTrades: total,
    wins,
    losses,
    breakevens,
    winRate,
    avgWin: Math.round(avgWin * 100) / 100,
    avgLoss: Math.round(avgLoss * 100) / 100,
    avgRR: Math.round(avgRR * 100) / 100,
  };
}
