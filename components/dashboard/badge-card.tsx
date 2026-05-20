'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Award } from 'lucide-react';
import type { Badge as BadgeType } from '@/types';
import { cn } from '@/lib/utils';

interface BadgeCardProps {
  badge: BadgeType;
  earned?: boolean;
}

export function BadgeCard({ badge, earned = true }: BadgeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
    >
      <Card className={cn('gradient-card', !earned && 'opacity-40 grayscale')}>
        <CardContent className="flex flex-col items-center gap-2 py-4 text-center">
          <div
            className="rounded-full p-2.5"
            style={{
              backgroundColor: `${badge.color}20`,
              color: badge.color,
            }}
          >
            <Award className="size-5" />
          </div>
          <span className="text-xs font-medium leading-tight">{badge.title}</span>
        </CardContent>
      </Card>
    </motion.div>
  );
}
