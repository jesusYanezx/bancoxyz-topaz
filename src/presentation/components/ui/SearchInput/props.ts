import type { StyleProp, TextInputProps, ViewStyle } from 'react-native';

export interface SearchInputProps
  extends Pick<TextInputProps, 'onSubmitEditing' | 'autoFocus' | 'returnKeyType'> {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
}
