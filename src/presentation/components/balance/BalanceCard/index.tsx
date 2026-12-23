import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';
import { formatCurrency } from '@/core/utils/currency';
import { Skeleton } from '@/presentation/components/ui/Skeleton';

import type { BalanceCardProps } from './props';
import { styles } from './style';
import { t } from '@/core/i18n';

const HIDDEN_AMOUNT = '$ ••••••••';
const AMOUNT_SKELETON_HEIGHT = 40;

export function BalanceCard({
  balance,
  isLoading,
  isError,
  hidden,
  onToggleHidden,
  onRetry,
}: BalanceCardProps) {
  const showAmount = Boolean(balance) && !isLoading;
  const showError = !balance && isError && !isLoading;

  const renderBody = () => {
    if (showAmount && balance) {
      const formatted = formatCurrency(balance.amount, balance.currency);
      return (
        <View
          style={styles.amountRow}
          accessible
          accessibilityLabel={hidden ? t('balance.hiddenLabel') : `${formatted} ${balance.currency}`}>
          <Text style={styles.amount} adjustsFontSizeToFit numberOfLines={1}>
            {hidden ? HIDDEN_AMOUNT : formatted}
          </Text>
          <Text style={styles.currency}>{balance.currency}</Text>
        </View>
      );
    }

    if (showError) {
      return (
        <View style={styles.errorRow}>
          <Text style={styles.errorText}>{t('balance.error')}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onRetry}
            style={({ pressed }) => [styles.retry, pressed && styles.retryPressed]}>
            <Ionicons name="refresh-outline" size={sizes.iconSm} color={colors.textInverse} />
            <Text style={styles.retryLabel}>{t('common.retry')}</Text>
          </Pressable>
        </View>
      );
    }

    return (
      <Skeleton
        tone="inverse"
        width="70%"
        height={AMOUNT_SKELETON_HEIGHT}
        style={styles.skeleton}
      />
    );
  };

  return (
    <View
      style={styles.card}
      accessibilityLabel={t('balance.accessibilityLabel')}
      accessibilityState={{ busy: isLoading }}>
      <View style={styles.header}>
        <Text style={styles.overline}>{t('balance.title')}</Text>
        {showAmount ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t(hidden ? 'balance.show' : 'balance.hide')}
            onPress={onToggleHidden}
            hitSlop={4}
            style={({ pressed }) => [styles.toggle, pressed && styles.togglePressed]}>
            <Ionicons
              name={hidden ? 'eye-off-outline' : 'eye-outline'}
              size={sizes.iconMd + 2}
              color={colors.textInverse}
            />
          </Pressable>
        ) : null}
      </View>
      {renderBody()}
    </View>
  );
}
