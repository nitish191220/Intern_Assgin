import React from 'react';
import { cn } from '@/lib/utils';

interface ActivityBarProps {
  score: number;
  className?: string;
}

export const ActivityBar: React.FC<ActivityBarProps> = ({ score, className }) => {
  const getActivityLevel = () => {
    if (score >= 70) return 'high';
    if (score >= 40) return 'medium';
    return 'low';
  };

  const getActivityColor = () => {
    const level = getActivityLevel();
    switch (level) {
      case 'high':
        return 'bg-activity-high';
      case 'medium':
        return 'bg-activity-medium';
      case 'low':
        return 'bg-activity-low';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={cn('h-full transition-all duration-300', getActivityColor())}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-xs text-muted-foreground font-medium">
        {score}%
      </span>
    </div>
  );
};