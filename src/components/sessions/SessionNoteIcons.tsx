import { MessageSquareText, StickyNote } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SessionNoteIconsProps {
  hasAthleteNote?: boolean;
  hasCoachNote?: boolean;
  className?: string;
  iconClassName?: string;
}

export default function SessionNoteIcons({
  hasAthleteNote,
  hasCoachNote,
  className,
  iconClassName,
}: SessionNoteIconsProps) {
  if (!hasAthleteNote && !hasCoachNote) return null;

  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      {hasAthleteNote && (
        <MessageSquareText
          className={cn('h-3.5 w-3.5 text-info', iconClassName)}
          aria-label="Urheilijan muistiinpano"
        />
      )}
      {hasCoachNote && (
        <StickyNote
          className={cn('h-3.5 w-3.5 text-info', iconClassName)}
          aria-label="Valmentajan muistiinpano"
        />
      )}
    </span>
  );
}
