import { useRouter } from 'expo-router';
import { useState } from 'react';
import { RefreshControl, SectionList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/core/constants/theme';
import { toIsoDate } from '@/core/utils/date';
import { countActiveFilters } from '@/domain/entities/TransferFilters';
import { FilterButton } from '@/presentation/components/history/FilterButton';
import { TransferRow } from '@/presentation/components/history/TransferRow';
import { TransferRowSkeleton } from '@/presentation/components/history/TransferRowSkeleton';
import { EmptyState } from '@/presentation/components/ui/EmptyState';
import { FilterChip } from '@/presentation/components/ui/FilterChip';
import { SearchInput } from '@/presentation/components/ui/SearchInput';
import {
  getFilterChips,
  getHistorySubtitle,
  toHistorySections,
  type HistorySection,
} from '@/presentation/formatters/history';
import { useHistoryFilters } from '@/presentation/hooks/useHistoryFilters';
import { useFilteredTransferHistory } from '@/presentation/hooks/useTransferHistory';

import { styles } from './styles';

const SKELETON_ROWS = [0, 1, 2, 3, 4];

export default function TransferHistoryScreen() {
  const router = useRouter();
  const { filters, params, setPayee, remove, clear } = useHistoryFilters();
  const history = useFilteredTransferHistory(filters);
  const [query, setQuery] = useState(filters.payee);
  const [syncedPayee, setSyncedPayee] = useState(filters.payee);
  const [refreshing, setRefreshing] = useState(false);

  if (filters.payee !== syncedPayee) {
    setSyncedPayee(filters.payee);
    setQuery(filters.payee);
  }

  const today = toIsoDate(new Date());
  const transfers = history.data ?? [];
  const sections = toHistorySections(transfers, today);
  const activeFilters = countActiveFilters(filters);
  const chips = getFilterChips(filters);
  const isNetworkError = history.error?.code === 'NETWORK';

  const subtitle = (() => {
    if (history.isPending) return 'Consultando tus movimientos…';
    if (history.isError) return isNetworkError ? 'Sin conexión' : 'No disponible';
    if (transfers.length === 0 && activeFilters === 0) return 'Sin movimientos';
    return getHistorySubtitle(transfers.length, activeFilters > 0);
  })();

  const onChangeQuery = (text: string) => {
    setQuery(text);
    setPayee(text);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await history.refetch();
    setRefreshing(false);
  };

  const openFilters = () => router.push({ pathname: '/history/filters', params });

  const renderEmpty = () => {
    if (history.isPending) {
      return (
        <View style={styles.skeletonCard} accessibilityLabel="Cargando transferencias">
          {SKELETON_ROWS.map((index) => (
            <TransferRowSkeleton key={index} showDivider={index > 0} />
          ))}
        </View>
      );
    }

    if (history.isError) {
      return (
        <View style={styles.empty}>
          <EmptyState
            tone="error"
            icon="cloud-offline-outline"
            title="No pudimos cargar tu historial"
            message={
              isNetworkError
                ? 'Hubo un error de conexión con el servidor. Revisa tu internet e intenta de nuevo.'
                : 'Ocurrió un problema al consultar tus transferencias. Intenta de nuevo.'
            }
            actionLabel="Reintentar"
            onAction={() => void history.refetch()}
          />
        </View>
      );
    }

    if (activeFilters > 0) {
      return (
        <View style={styles.empty}>
          <EmptyState
            icon="search-outline"
            title="No encontramos transferencias"
            message="Prueba con otros filtros o límpialos para ver todos tus movimientos."
            actionLabel="Limpiar filtros"
            onAction={clear}
          />
        </View>
      );
    }

    return (
      <View style={styles.empty}>
        <EmptyState
          icon="swap-horizontal-outline"
          title="Aún no tienes transferencias"
          message="Cuando envíes dinero, verás aquí cada movimiento con su fecha y valor."
          actionLabel="Hacer una transferencia"
          onAction={() => router.navigate('/transfer')}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <SectionList<HistorySection['data'][number], HistorySection>
        sections={sections}
        keyExtractor={(item) => item.key}
        stickySectionHeadersEnabled={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.titles}>
              <Text style={styles.title} accessibilityRole="header">
                Historial de transferencias
              </Text>
              <Text style={styles.subtitle} accessibilityLiveRegion="polite">
                {subtitle}
              </Text>
            </View>
            <View style={styles.searchRow}>
              <SearchInput
                style={styles.search}
                value={query}
                onChangeText={onChangeQuery}
                placeholder="Buscar por destinatario"
                accessibilityLabel="Buscar por destinatario"
              />
              <FilterButton count={activeFilters} onPress={openFilters} />
            </View>
            {chips.length > 0 ? (
              <View style={styles.chips}>
                {chips.map((chip) => (
                  <FilterChip key={chip.key} label={chip.label} onRemove={() => remove(chip.key)} />
                ))}
              </View>
            ) : null}
          </View>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader} accessibilityRole="header">
            {section.title}
          </Text>
        )}
        renderItem={({ item, index, section }) => (
          <View
            style={[
              styles.row,
              index === 0 && styles.rowFirst,
              index === section.data.length - 1 && styles.rowLast,
            ]}>
            <TransferRow transfer={item} showDivider={index > 0} />
          </View>
        )}
        ListEmptyComponent={renderEmpty}
      />
    </SafeAreaView>
  );
}
