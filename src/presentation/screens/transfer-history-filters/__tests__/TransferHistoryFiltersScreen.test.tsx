import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { TRANSFER_FILTERS_MESSAGES } from '@/domain/validators/transferFiltersValidator';
import TransferHistoryFiltersScreen from '@/presentation/screens/transfer-history-filters';
import { getPresetRange } from '@/presentation/screens/transfer-history-filters/presets';

const mockDismissTo = jest.fn();
const mockBack = jest.fn();
let mockParams: Record<string, string> = {};

jest.mock('expo-router', () => ({
  useRouter: () => ({ dismissTo: mockDismissTo, back: mockBack }),
  useLocalSearchParams: () => mockParams,
}));

const renderWithInsets = (ui: ReactElement) =>
  render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 0, left: 0, right: 0, bottom: 0 },
      }}>
      {ui}
    </SafeAreaProvider>,
  );

describe('TransferHistoryFiltersScreen', () => {
  beforeEach(() => {
    mockParams = {};
    mockDismissTo.mockReset();
    mockBack.mockReset();
  });

  it('starts from the current filters and applies the changes to the history URL', async () => {
    mockParams = { q: 'Mariana', min: '100000' };
    await renderWithInsets(<TransferHistoryFiltersScreen />);

    expect(screen.getByDisplayValue('Mariana')).toBeTruthy();
    expect(screen.getByDisplayValue('100.000')).toBeTruthy();

    await fireEvent.changeText(screen.getByLabelText('Máximo'), '1000000');
    await fireEvent.press(screen.getByText('Este mes'));
    await fireEvent.press(screen.getByText('Aplicar filtros'));

    const month = getPresetRange('month', new Date());
    expect(mockDismissTo).toHaveBeenCalledWith({
      pathname: '/transfer-history',
      params: { q: 'Mariana', min: '100000', max: '1000000', from: month.from, to: month.to },
    });
  });

  it('blocks inverted value ranges', async () => {
    await renderWithInsets(<TransferHistoryFiltersScreen />);

    await fireEvent.changeText(screen.getByLabelText('Mínimo'), '500000');
    await fireEvent.changeText(screen.getByLabelText('Máximo'), '100000');

    expect(screen.getByText(TRANSFER_FILTERS_MESSAGES.valueRange)).toBeTruthy();
    await fireEvent.press(screen.getByText('Aplicar filtros'));
    expect(mockDismissTo).not.toHaveBeenCalled();
  });

  it('clears every field and toggles presets off', async () => {
    mockParams = { q: 'Mariana', max: '50000' };
    await renderWithInsets(<TransferHistoryFiltersScreen />);

    await fireEvent.press(screen.getByText('Últimos 7 días'));
    await fireEvent.press(screen.getByText('Últimos 7 días'));
    await fireEvent.press(screen.getByText('Limpiar'));
    await fireEvent.press(screen.getByText('Aplicar filtros'));

    expect(mockDismissTo).toHaveBeenCalledWith({
      pathname: '/transfer-history',
      params: { q: '', min: '', max: '', from: '', to: '' },
    });
  });

  it('closes without applying', async () => {
    await renderWithInsets(<TransferHistoryFiltersScreen />);
    await fireEvent.press(screen.getByLabelText('Cerrar filtros'));
    expect(mockBack).toHaveBeenCalled();
    expect(mockDismissTo).not.toHaveBeenCalled();
  });
});
