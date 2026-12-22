export type BannerVariant = 'error' | 'warning' | 'info';

export interface BannerProps {
  variant: BannerVariant;
  title: string;
  message?: string;
}
