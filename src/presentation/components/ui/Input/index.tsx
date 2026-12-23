import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';
import { t } from '@/core/i18n';

import type { InputProps } from './props';
import { styles } from './style';

export function Input({
  label,
  error,
  hint,
  invalid = false,
  secureToggle = false,
  secureTextEntry,
  editable = true,
  containerStyle,
  style,
  onFocus,
  onBlur,
  ref,
  ...rest
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const hasError = Boolean(error) || invalid;
  const isSecure = secureToggle ? !visible : secureTextEntry;

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View
        style={[
          styles.field,
          focused && styles.fieldFocused,
          hasError && styles.fieldError,
          !editable && styles.fieldDisabled,
        ]}>
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          accessibilityHint={error ?? hint}
          placeholderTextColor={colors.textTertiary}
          editable={editable}
          secureTextEntry={isSecure}
          style={[
            styles.input,
            secureToggle && styles.inputWithAccessory,
            !editable && styles.inputDisabled,
            style,
          ]}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          {...rest}
        />
        {secureToggle ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t(visible ? 'input.hidePassword' : 'input.showPassword')}
            onPress={() => setVisible((current) => !current)}
            style={({ pressed }) => [styles.accessory, pressed && styles.accessoryPressed]}>
            <Ionicons
              name={visible ? 'eye-off-outline' : 'eye-outline'}
              size={sizes.iconMd + 2}
              color={colors.icon}
            />
          </Pressable>
        ) : null}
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
