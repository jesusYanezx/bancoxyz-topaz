import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';

import type { AmountInputProps } from './props';
import { styles } from './style';

export function AmountInput({
  value,
  currency,
  onChangeText,
  accessibilityLabel,
  error,
  hint,
  onBlur,
  ...rest
}: AmountInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.container}>
      <View style={[styles.field, focused && styles.fieldFocused, error ? styles.fieldError : null]}>
        <Text style={styles.symbol}>$</Text>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          accessibilityLabel={accessibilityLabel}
          accessibilityHint={error ?? hint}
          keyboardType="number-pad"
          placeholder="0"
          placeholderTextColor={colors.textTertiary}
          style={styles.input}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          {...rest}
        />
        <Text style={styles.currency}>{currency}</Text>
      </View>
      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle-outline" size={sizes.iconSm - 2} color={colors.error} />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : hint ? (
        <Text style={styles.hint}>{hint}</Text>
      ) : null}
    </View>
  );
}
