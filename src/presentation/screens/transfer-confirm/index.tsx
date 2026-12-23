import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { BackHandler, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing, colors, sizes } from '@/core/constants/theme';
import { formatCurrency } from '@/core/utils/currency';
import { formatDate, toIsoDate } from '@/core/utils/date';
import { getStatusForDate } from '@/domain/entities/Transfer';
import { TransferDetails } from '@/presentation/components/transfer/TransferDetails';
import { Button } from '@/presentation/components/ui/Button';
import { formatCurrencyLabel, formatDocument } from '@/presentation/formatters/transfer';
import { useMakeTransfer } from '@/presentation/hooks/useTransfer';
import { toTransferRequest, useTransferStore } from '@/presentation/store/transfer-store';

import { styles } from './styles';
import { t } from '@/core/i18n';

export default function TransferConfirmScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const draft = useTransferStore((state) => state.draft);
  const setOutcome = useTransferStore((state) => state.setOutcome);
  const resetDraft = useTransferStore((state) => state.resetDraft);
  const transfer = useMakeTransfer();
  const isPending = transfer.isPending;
  const request = toTransferRequest(draft);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => isPending);
    return () => subscription.remove();
  }, [isPending]);

  if (!request) {
    return <Redirect href="/transfer" />;
  }

  const today = toIsoDate(new Date());
  const isScheduled = getStatusForDate(request.date, today) === 'scheduled';

  const confirm = () => {
    transfer.mutate(request, {
      onSuccess: (receipt) => {
        setOutcome({ kind: 'success', receipt });
        resetDraft();
        router.replace('/transfer/result');
      },
      onError: (error) => {
        if (error.code === 'UNAUTHORIZED') return;
        setOutcome({ kind: 'failure', request, error });
        router.replace('/transfer/result');
      },
    });
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + spacing[4] }]}>
      <Stack.Screen options={{ gestureEnabled: !isPending }} />

      <Text style={styles.title} accessibilityRole="header">
        {t('confirm.title')}
      </Text>

      <View
        style={styles.amountBlock}
        accessible
        accessibilityLabel={`${t('confirm.amountLabel')} ${formatCurrency(request.value, request.currency)} ${request.currency}`}>
        <Text style={styles.overline}>{t('confirm.amountLabel')}</Text>
        <Text style={styles.amount} adjustsFontSizeToFit numberOfLines={1}>
          {formatCurrency(request.value, request.currency)}
        </Text>
        <View style={styles.currencyChip}>
          <Text style={styles.currencyChipLabel}>{formatCurrencyLabel(request.currency)}</Text>
        </View>
      </View>

      <TransferDetails
        variant="muted"
        dividers
        rows={[
          { label: t('confirm.recipient'), value: formatDocument(request.payeeDocument) },
          { label: t('confirm.currency'), value: request.currency },
          {
            label: t(isScheduled ? 'confirm.scheduledDate' : 'confirm.date'),
            value: formatDate(request.date),
            badge: isScheduled
              ? { label: t('confirm.future'), tone: 'scheduled', withIcon: true }
              : { label: t('common.today'), tone: 'neutral' },
          },
        ]}
      />

      <View style={styles.note}>
        <Ionicons name="information-circle-outline" size={sizes.iconSm + 2} color={colors.icon} />
        <Text style={styles.noteText}>{t('confirm.note')}</Text>
      </View>

      <View style={styles.actions}>
        <Button
          title={t(isPending ? 'confirm.submitting' : 'confirm.submit')}
          loading={isPending}
          onPress={confirm}
        />
        <Button
          title={t('confirm.edit')}
          variant="secondary"
          disabled={isPending}
          onPress={() => router.back()}
        />
      </View>
    </View>
  );
}
