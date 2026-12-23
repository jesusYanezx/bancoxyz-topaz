export interface CalendarProps {
  value: string | null;
  onSelect: (date: string) => void;
  minimumDate?: Date;
  maximumDate?: Date;
}
