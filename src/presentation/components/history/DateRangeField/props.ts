export type DateRangeBoundary = 'from' | 'to';

export interface DateRangeFieldProps {
  from: string | null;
  to: string | null;
  onChange: (boundary: DateRangeBoundary, date: string) => void;
  error?: string;
}
