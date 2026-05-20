import { createClient } from '@/lib/supabase/server';
import type { Badge, UserBadge } from '@/types';

export async function getBadges(): Promise<Badge[]> {
  const supabase = await createClient();
  const { data } = await supabase.from('badges').select('*').order('created_at');
  return (data as Badge[]) || [];
}

export async function getUserBadges(userId: string): Promise<(UserBadge & { badge: Badge })[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('user_badges')
    .select('*, badge:badges(*)')
    .eq('user_id', userId);
  return (data as (UserBadge & { badge: Badge })[]) || [];
}

export async function awardBadge(userId: string, badgeId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from('user_badges').upsert(
    { user_id: userId, badge_id: badgeId },
    { onConflict: 'user_id,badge_id' }
  );
  if (error) throw error;
}
