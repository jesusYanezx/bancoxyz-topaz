export interface DatePickerFieldProps {
  label: string;
  value: string | null;
  onChange: (date: string) => void;
  minimumDate: Date;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  onOpen?: () => void;
}
