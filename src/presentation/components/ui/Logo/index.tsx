import { Text, View } from 'react-native';

import { APP_NAME } from '@/core/constants/app';

import type { LogoProps } from './props';
import { MARK_SIZE, styles } from './style';

const WORDMARK_SIZE = { sm: 18, md: 22 } as const;

export function Logo({ size = 'md' }: LogoProps) {
  const mark = MARK_SIZE[size];
  const barLength = Math.round(mark * 0.39);
  const barThickness = Math.max(2, Math.round(mark * 0.064));
  const bar = { width: barLength, height: barThickness };

  return (
    <View accessible accessibilityRole="image" accessibilityLabel={APP_NAME} style={styles.container}>
      <View
        style={[styles.mark, { width: mark, height: mark, borderRadius: Math.round(mark * 0.3) }]}>
        <View style={[styles.bar, styles.barPrimary, bar]} />
        <View style={[styles.bar, styles.barAccent, bar]} />
      </View>
      <Text style={[styles.wordmark, { fontSize: WORDMARK_SIZE[size] }]}>
        Banco<Text style={styles.wordmarkStrong}>XYZ</Text>
      </Text>
    </View>
  );
}
