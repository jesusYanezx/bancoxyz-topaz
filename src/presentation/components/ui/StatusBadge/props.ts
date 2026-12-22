export type StatusBadgeTone = 'success' | 'scheduled' | 'neutral';

export interface StatusBadgeProps {
  label: string;
  tone: StatusBadgeTone;
  withIcon?: boolean;
}
