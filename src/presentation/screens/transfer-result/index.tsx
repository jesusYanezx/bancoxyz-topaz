import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { BackHandler, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, sizes } from '@/core/constants/theme';
import { formatCurrency } from '@/core/utils/currency';
import { formatDate } from '@/core/utils/date';
import type { TransferRequest } from '@/domain/entities/Transfer';
import { TransferDetails } from '@/presentation/components/transfer/TransferDetails';
import type { TransferDetailRow } from '@/presentation/components/transfer/TransferDetails/props';
import { Button } from '@/presentation/components/ui/Button';
import { formatDocument } from '@/presentation/formatters/transfer';
import { useTransferStore } from '@/presentation/store/transfer-store';

import { getResultContent, type ResultVariant } from './content';
import { styles } from './styles';

type IconName = keyof typeof Ionicons.glyphMap;

const ICONS: Record<ResultVariant, { name: IconName; color: string }> = {
  success: { name: 'checkmark', color: colors.success },
  scheduled: { name: 'calendar-outline', color: colors.scheduledIcon },
  failure: { name: 'close', color: colors.error },
};

const getReceiptRows = (request: TransferRequest, variant: ResultVariant): TransferDetailRow[] => {
  const payee = { label: 'Destinatario', value: formatDocument(request.payeeDocument) };
  if (variant === 'scheduled') {
    return [
      payee,
      { label: 'Se ejecutará el', value: formatDate(request.date) },
      { label: 'Estado', badge: { label: 'Programada', tone: 'scheduled' } },
    ];
  }
  return [
    payee,
    { label: 'Fecha', value: formatDate(request.date) },
    { label: 'Estado', badge: { label: 'Exitosa', tone: 'success' } },
  ];
};

export default function TransferResultScreen() {
  const router = useRouter();
  const outcome = useTransferStore((state) => state.outcome);

  const goHome = () => router.dismissTo('/');
  const goToHistory = () => router.dismissTo('/transfer-history');
  const retry = () => router.replace('/transfer/confirm');

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      router.dismissTo('/');
      return true;
    });
    return () => subscription.remove();
  }, [router]);

  if (!outcome) {
    return <Redirect href="/" />;
  }

  const content = getResultContent(outcome);
  const icon = ICONS[content.variant];
  const request = outcome.kind === 'success' ? outcome.receipt : outcome.request;
  const isFailure = content.variant === 'failure';

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Cerrar y volver al inicio"
          onPress={goHome}
          hitSlop={8}
          style={({ pressed }) => [styles.close, pressed && styles.closePressed]}>
          <Ionicons name="close" size={sizes.iconLg} color={colors.icon} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero} accessibilityLiveRegion="polite">
          <View style={[styles.iconCircle, styles[`${content.variant}Circle`]]}>
            <Ionicons name={icon.name} size={36} color={icon.color} />
          </View>
          <Text style={styles.title} accessibilityRole="header">
            {content.title}
          </Text>
          <Text style={styles.message}>{content.message}</Text>
        </View>

        {isFailure ? (
          <View style={styles.note}>
            <Ionicons name="information-circle-outline" size={sizes.iconSm + 2} color={colors.icon} />
            <Text style={styles.noteText}>
              Tus datos se conservan: al reintentar volverás al resumen sin tener que escribirlos de
              nuevo.
            </Text>
          </View>
        ) : (
          <View style={styles.receipt}>
            <View
              style={styles.amountBlock}
              accessible
              accessibilityLabel={`${content.variant === 'scheduled' ? 'Valor a transferir' : 'Valor transferido'} ${formatCurrency(request.value, request.currency)} ${request.currency}`}>
              <Text style={styles.overline}>
                {content.variant === 'scheduled' ? 'Valor a transferir' : 'Valor transferido'}
              </Text>
              <View style={styles.amountRow}>
                <Text style={styles.amount} adjustsFontSizeToFit numberOfLines={1}>
                  {formatCurrency(request.value, request.currency)}
                </Text>
                <Text style={styles.amountCurrency}>{request.currency}</Text>
              </View>
            </View>
            <TransferDetails variant="plain" rows={getReceiptRows(request, content.variant)} />
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {isFailure ? (
          <>
            <Button title="Intentar de nuevo" onPress={retry} />
            <Button title="Volver al inicio" variant="text" onPress={goHome} />
          </>
        ) : (
          <>
            <Button title="Volver al inicio" onPress={goHome} />
            <Button title="Ver historial" variant="text" onPress={goToHistory} />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
