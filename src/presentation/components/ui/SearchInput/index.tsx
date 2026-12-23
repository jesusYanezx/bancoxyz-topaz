import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';
import { t } from '@/core/i18n';

import type { SearchInputProps } from './props';
import { styles } from './style';

export function SearchInput({
  value,
  onChangeText,
  placeholder,
  accessibilityLabel,
  style,
  ...rest
}: SearchInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.field, focused && styles.fieldFocused, style]}>
      <Ionicons name="search-outline" size={sizes.iconMd} color={colors.icon} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        accessibilityLabel={accessibilityLabel}
        autoCapitalize="words"
        autoCorrect={false}
        returnKeyType="search"
        style={styles.input}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...rest}
      />
      {value.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('history.clearSearch')}
          onPress={() => onChangeText('')}
          style={({ pressed }) => [styles.clear, pressed && styles.clearPressed]}>
          <Ionicons name="close-circle" size={sizes.iconMd} color={colors.textTertiary} />
        </Pressable>
      ) : null}
    </View>
  );
}
