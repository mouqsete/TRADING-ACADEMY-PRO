'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color?: string;
}

export function StatCard({ title, value, subtitle, icon, color }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="gradient-card">
        <CardContent className="flex items-start gap-3 pt-4">
          <div
            className={cn(
              'rounded-lg p-2',
              color || 'bg-primary/10 text-primary'
            )}
          >
            {icon}
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-muted-foreground">{title}</span>
            <span className="text-2xl font-bold">{value}</span>
            {subtitle && (
              <span className="text-xs text-muted-foreground">{subtitle}</span>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
