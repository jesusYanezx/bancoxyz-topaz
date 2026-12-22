import { ActivityIndicator, Pressable, Text } from 'react-native';

import { colors } from '@/core/constants/theme';

import type { ButtonProps } from './props';
import { styles } from './style';

export function Button({
  title,
  variant = 'primary',
  loading = false,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const isDisabled = Boolean(disabled) || loading;
  const isPrimary = variant === 'primary';
  const showDisabled = Boolean(disabled) && !loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && !isDisabled && [styles[`${variant}Pressed`], styles.pressedScale],
        showDisabled && styles[`${variant}Disabled`],
        style,
      ]}
      {...rest}>
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.textInverse : colors.primary} />
      ) : null}
      <Text
        style={[
          styles.label,
          isPrimary && styles.labelPrimary,
          showDisabled && styles.labelDisabled,
        ]}>
        {title}
      </Text>
    </Pressable>
  );
}
