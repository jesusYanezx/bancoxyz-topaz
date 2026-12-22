export type BannerVariant = 'error' | 'warning' | 'info' | 'scheduled';

export interface BannerProps {
  variant: BannerVariant;
  title: string;
  message?: string;
}
