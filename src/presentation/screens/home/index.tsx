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
          title="No pudimos cargar tus transferencias"
          message="Revisa tu conexión e inténtalo de nuevo."
          actionLabel="Reintentar"
          onAction={() => void transfers.refetch()}
        />
      );
    }

    if (rows.length === 0) {
      return (
        <EmptyState
          icon="swap-horizontal-outline"
          title="Aún no tienes transferencias"
          message="Cuando envíes dinero, lo verás aquí."
          actionLabel="Hacer una transferencia"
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
            accessibilityLabel="Cerrar sesión"
            onPress={() => void logout()}
            style={({ pressed }) => [styles.logout, pressed && styles.logoutPressed]}>
            <Ionicons name="log-out-outline" size={sizes.iconMd} color={colors.icon} />
          </Pressable>
        </View>

        <View style={styles.greeting}>
          <Text style={styles.date}>{formatLongDate(now)}</Text>
          <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
            {firstName ? `Hola, ${firstName}` : 'Hola'}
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
            title="Transferir"
            subtitle="Envía dinero"
            icon="arrow-up-outline"
            iconRotation={45}
            onPress={goToTransfer}
          />
          <QuickAction
            title="Historial"
            subtitle="Tus movimientos"
            icon="time-outline"
            tone="subtle"
            onPress={goToHistory}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Últimas transferencias
          </Text>
          {rows.length > 0 ? (
            <Pressable accessibilityRole="link" onPress={goToHistory} hitSlop={8}>
              <Text style={styles.sectionLink}>Ver todo</Text>
            </Pressable>
          ) : null}
        </View>

        <Card style={styles.list}>{renderTransfers()}</Card>
      </ScrollView>
    </SafeAreaView>
  );
}
