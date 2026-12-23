import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, sizes } from '@/core/constants/theme';
import { formatLongDate, toIsoDate } from '@/core/utils/date';
import { BalanceCard } from '@/presentation/components/balance/BalanceCard';
import { TransferRow } from '@/presentation/components/history/TransferRow';
import { TransferRowSkeleton } from '@/presentation/components/history/TransferRowSkeleton';
import { QuickAction } from '@/presentation/components/home/QuickAction';
import { Card } from '@/presentation/components/ui/Card';
import { EmptyState } from '@/presentation/components/ui/EmptyState';
import { Logo } from '@/presentation/components/ui/Logo';
import { getFirstName, toTransferRowModel } from '@/presentation/formatters/transfer';
import { useBalance } from '@/presentation/hooks/useBalance';
import { useBalanceVisibility } from '@/presentation/hooks/useBalanceVisibility';
import { useLogout } from '@/presentation/hooks/useSession';
import {
  RECENT_TRANSFERS_LIMIT,
  useRecentTransfers,
} from '@/presentation/hooks/useTransferHistory';
import { useAuthStore } from '@/presentation/store/auth-store';

import { styles } from './styles';
import { t } from '@/core/i18n';

const SKELETON_ROWS = Array.from({ length: RECENT_TRANSFERS_LIMIT }, (_, index) => index);

export default function HomeScreen() {
  const router = useRouter();
  const logout = useLogout();
  const user = useAuthStore((state) => state.user);
  const balance = useBalance();
  const transfers = useRecentTransfers();
  const { hidden, toggle } = useBalanceVisibility();
  const [refreshing, setRefreshing] = useState(false);

  const now = new Date();
  const today = toIsoDate(now);
  const firstName = user ? getFirstName(user.name) : '';

  const rows = (transfers.data ?? []).map((transfer, index) =>
    toTransferRowModel(transfer, today, index),
  );

  const goToTransfer = () => router.navigate('/transfer');
  const goToHistory = () => router.navigate('/transfer-history');

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.allSettled([balance.refetch(), transfers.refetch()]);
    setRefreshing(false);
  };

  const renderTransfers = () => {
    if (transfers.isPending) {
      return SKELETON_ROWS.map((index) => (
        <TransferRowSkeleton key={index} showDivider={index > 0} />
      ));
    }

    if (transfers.isError) {
      return (
        <EmptyState
          tone="error"
          icon="cloud-offline-outline"
          title={t('home.error.title')}
          message={t('home.error.message')}
          actionLabel={t('common.retry')}
          onAction={() => void transfers.refetch()}
        />
      );
    }

    if (rows.length === 0) {
      return (
        <EmptyState
          icon="swap-horizontal-outline"
          title={t('home.empty.title')}
          message={t('home.empty.message')}
          actionLabel={t('home.empty.action')}
          onAction={goToTransfer}
        />
      );
    }

    return rows.map((row, index) => (
      <TransferRow key={row.key} transfer={row} showDivider={index > 0} />
    ));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }>
        <View style={styles.header}>
          <Logo size="sm" />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('home.logout')}
            onPress={() => void logout()}
            style={({ pressed }) => [styles.logout, pressed && styles.logoutPressed]}>
            <Ionicons name="log-out-outline" size={sizes.iconMd} color={colors.icon} />
          </Pressable>
        </View>

        <View style={styles.greeting}>
          <Text style={styles.date}>{formatLongDate(now)}</Text>
          <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
            {firstName ? t('home.greeting', { name: firstName }) : t('home.greetingFallback')}
          </Text>
        </View>

        <BalanceCard
          balance={balance.data}
          isLoading={balance.isPending}
          isError={balance.isError}
          hidden={hidden}
          onToggleHidden={() => void toggle()}
          onRetry={() => void balance.refetch()}
        />

        <View style={styles.actions}>
          <QuickAction
            title={t('home.transferAction.title')}
            subtitle={t('home.transferAction.subtitle')}
            icon="arrow-up-outline"
            iconRotation={45}
            onPress={goToTransfer}
          />
          <QuickAction
            title={t('home.historyAction.title')}
            subtitle={t('home.historyAction.subtitle')}
            icon="time-outline"
            tone="subtle"
            onPress={goToHistory}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            {t('home.recentTitle')}
          </Text>
          {rows.length > 0 ? (
            <Pressable accessibilityRole="link" onPress={goToHistory} hitSlop={8}>
              <Text style={styles.sectionLink}>{t('home.seeAll')}</Text>
            </Pressable>
          ) : null}
        </View>

        <Card style={styles.list}>{renderTransfers()}</Card>
      </ScrollView>
    </SafeAreaView>
  );
}
