'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import type { Lesson } from '@/types';

interface LessonCardProps {
  lesson: Lesson;
  levelTitle: string;
  levelColor?: string;
  completed?: boolean;
}

export function LessonCard({ lesson, levelTitle, levelColor, completed }: LessonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <Card className="gradient-card transition-colors hover:bg-card/80">
        <CardContent className="flex items-center gap-3 py-3">
          {completed ? (
            <CheckCircle2 className="size-5 shrink-0 text-emerald-400" />
          ) : (
            <Circle className="size-5 shrink-0 text-muted-foreground" />
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span
              className="w-fit rounded-md px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide"
              style={{
                backgroundColor: levelColor ? `${levelColor}20` : undefined,
                color: levelColor || undefined,
              }}
            >
              {levelTitle}
            </span>
            <span className="truncate text-sm font-medium">{lesson.title}</span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3" />
              {lesson.estimated_minutes} min
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
