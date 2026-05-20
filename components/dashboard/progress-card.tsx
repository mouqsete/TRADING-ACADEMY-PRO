'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface ProgressCardProps {
  title: string;
  current: number;
  total: number;
}

export function ProgressCard({ title, current, total }: ProgressCardProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <Card className="gradient-card">
        <CardContent className="flex flex-col gap-3 pt-4">
          <div className="flex w-full items-center justify-between">
            <span className="text-sm font-medium">{title}</span>
            <span className="text-sm text-muted-foreground tabular-nums">{percentage}%</span>
          </div>
          <Progress value={percentage} />
          <div className="text-right text-xs text-muted-foreground">
            {current} / {total}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
