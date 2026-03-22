import { cn } from '../../lib/utils';
import { RiskLevel } from '../../types';

interface BadgeProps {
  status: RiskLevel;
  className?: string;
}

export function Badge({ status, className }: BadgeProps) {
  const styles = {
    Healthy: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    Moderate: 'bg-amber-50 text-amber-700 border-amber-100',
    Distressed: 'bg-red-50 text-red-700 border-red-100',
  };

  return (
    <span
      className={cn(
        'px-2.5 py-0.5 rounded-full text-xs font-semibold border',
        styles[status],
        className
      )}
    >
      {status}
    </span>
  );
}
