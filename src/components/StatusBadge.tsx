import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'active' | 'contacted' | 'qualified' | 'nurturing' | 'cold' | 'paused' | 'completed' | 'draft';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const getStatusStyles = () => {
    switch (status) {
      case 'active':
        return 'bg-success/10 text-success border-success/20 hover:bg-success/20';
      case 'contacted':
        return 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20';
      case 'qualified':
        return 'bg-success/10 text-success border-success/20 hover:bg-success/20';
      case 'nurturing':
        return 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20';
      case 'cold':
        return 'bg-muted text-muted-foreground border-border hover:bg-muted/80';
      case 'paused':
        return 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20';
      case 'completed':
        return 'bg-success/10 text-success border-success/20 hover:bg-success/20';
      case 'draft':
        return 'bg-muted text-muted-foreground border-border hover:bg-muted/80';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getStatusText = () => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <Badge
      variant="outline"
      className={cn(
        'text-xs font-medium transition-colors',
        getStatusStyles(),
        className
      )}
    >
      {getStatusText()}
    </Badge>
  );
};