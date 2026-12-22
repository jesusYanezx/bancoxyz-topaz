import { View } from 'react-native';

import { sizes } from '@/core/constants/theme';
import { Skeleton } from '@/presentation/components/ui/Skeleton';

import type { TransferRowSkeletonProps } from './props';
import { styles } from './style';

export function TransferRowSkeleton({ showDivider = false }: TransferRowSkeletonProps) {
  return (
    <View style={[styles.container, showDivider && styles.divider]}>
      <Skeleton width={sizes.iconCircle} height={sizes.iconCircle} rounded />
      <View style={styles.texts}>
        <Skeleton width="60%" height={14} />
        <Skeleton width="35%" height={12} />
      </View>
      <View style={styles.amounts}>
        <Skeleton width={72} height={14} />
        <Skeleton width={28} height={12} />
      </View>
    </View>
  );
}
