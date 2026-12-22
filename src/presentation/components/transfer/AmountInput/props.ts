import type { TextInputProps } from 'react-native';

export interface AmountInputProps
  extends Pick<TextInputProps, 'onBlur' | 'onSubmitEditing' | 'returnKeyType' | 'editable'> {
  value: string;
  currency: string;
  onChangeText: (text: string) => void;
  accessibilityLabel: string;
  error?: string;
  hint?: string;
}
