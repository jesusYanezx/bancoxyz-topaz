import { useRef } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { spacing } from '@/core/constants/theme';
import { parseIsoDate } from '@/core/utils/date';
import { getStatusForDate } from '@/domain/entities/Transfer';
import { TRANSFER_MESSAGES } from '@/domain/validators/transferValidator';
import { AmountInput } from '@/presentation/components/transfer/AmountInput';
import { DatePickerField } from '@/presentation/components/transfer/DatePickerField';
import { TransferDetails } from '@/presentation/components/transfer/TransferDetails';
import { Banner } from '@/presentation/components/ui/Banner';
import { Button } from '@/presentation/components/ui/Button';
import { Input } from '@/presentation/components/ui/Input';
import {
  formatAmountWithCurrency,
  formatDocument,
  formatScheduledMessage,
  formatTransferDateLabel,
} from '@/presentation/formatters/transfer';
import { useTransferForm } from '@/presentation/hooks/useTransferForm';

import { styles } from './styles';

export default function TransferScreen() {
  const form = useTransferForm();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const dateFieldY = useRef(0);
  const revealDatePicker = useRef(false);

  const onContentSizeChange = () => {
    if (!revealDatePicker.current) return;
    revealDatePicker.current = false;
    scrollRef.current?.scrollTo({ y: Math.max(dateFieldY.current - spacing[4], 0), animated: true });
  };
  const { draft, errors, balance, today, value, currency } = form;
  const isScheduled = draft.date ? getStatusForDate(draft.date, today) === 'scheduled' : false;
  const showSummary = form.isValid && value !== null && draft.date !== null;

  const availableHint = balance
    ? `Disponible: ${formatAmountWithCurrency(balance.amount, balance.currency)}`
    : undefined;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollRef}
          onContentSizeChange={onContentSizeChange}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag">
          <Text style={styles.title} accessibilityRole="header">
            Nueva transferencia
          </Text>

          <Input
            label="Documento del destinatario"
            value={draft.payeeDocument}
            onChangeText={form.setPayeeDocument}
            onBlur={() => form.touch('payeeDocument')}
            keyboardType="number-pad"
            inputMode="numeric"
            placeholder="Ej. 1020456789"
            error={errors.payeeDocument}
            hint={TRANSFER_MESSAGES.documentHint}
            editable={!form.validating}
          />

          <View style={styles.amountGroup}>
            <Text style={styles.label}>Valor a transferir</Text>
            <AmountInput
              accessibilityLabel="Valor a transferir"
              value={draft.amountText}
              currency={currency}
              onChangeText={form.setAmountText}
              onBlur={() => form.touch('value')}
              error={errors.value}
              hint={availableHint}
              editable={!form.validating}
            />
          </View>

          <View onLayout={(event) => (dateFieldY.current = event.nativeEvent.layout.y)}>
            <DatePickerField
              label="Fecha de transferencia"
              value={draft.date}
              onChange={form.setDate}
              onOpen={() => (revealDatePicker.current = true)}
              minimumDate={parseIsoDate(today)}
              error={errors.date}
              disabled={form.validating}
            />
          </View>

          {isScheduled && draft.date && !errors.date ? (
            <Banner
              variant="scheduled"
              title="Transferencia programada"
              message={formatScheduledMessage(draft.date)}
            />
          ) : null}

          {showSummary && value !== null && draft.date ? (
            <TransferDetails
              title="Resumen"
              rows={[
                { label: 'Destinatario', value: formatDocument(draft.payeeDocument) },
                { label: 'Valor', value: formatAmountWithCurrency(value, currency) },
                {
                  label: 'Fecha',
                  value: formatTransferDateLabel(draft.date, today),
                  suffix: isScheduled ? 'Programada' : undefined,
                },
              ]}
            />
          ) : null}
        </ScrollView>

        <View style={styles.footer}>
          <Button
            title={form.validating ? 'Validando datos…' : 'Continuar'}
            loading={form.validating}
            disabled={!form.canSubmit}
            onPress={() => void form.submit()}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
