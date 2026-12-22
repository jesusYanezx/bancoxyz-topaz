import type { Ref } from 'react';
import type { StyleProp, TextInputInstance, TextInputProps, ViewStyle } from 'react-native';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  invalid?: boolean;
  secureToggle?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  ref?: Ref<TextInputInstance>;
}
