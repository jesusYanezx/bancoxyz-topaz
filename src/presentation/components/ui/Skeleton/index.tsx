import { useEffect, useState } from 'react';
import { Animated } from 'react-native';

import type { SkeletonProps } from './props';
import { styles } from './style';

const PULSE_DURATION = 700;
const MIN_OPACITY = 0.45;

export function Skeleton({
  width = '100%',
  height,
  rounded = false,
  tone = 'default',
  style,
}: SkeletonProps) {
  const [opacity] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: MIN_OPACITY,
          duration: PULSE_DURATION,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, { toValue: 1, duration: PULSE_DURATION, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.base,
        styles[tone],
        rounded && styles.rounded,
        { width, height, opacity },
        style,
      ]}
    />
  );
}
