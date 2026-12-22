import { fireEvent, render, screen } from '@testing-library/react-native';

import { AppError } from '@/domain/errors/AppError';
import TransferResultScreen from '@/presentation/screens/transfer-result';
import { useTransferStore } from '@/presentation/store/transfer-store';

const mockReplace = jest.fn();
const mockDismissTo = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace, dismissTo: mockDismissTo }),
  Redirect: ({ href }: { href: string }) => {
    const { Text } = jest.requireActual('react-native');
    return <Text>{`redirect:${href}`}</Text>;
  },
}));

const request = { value: 250000, currency: 'COP', payeeDocument: '1020456789', date: '2026-12-24' };

describe('TransferResultScreen', () => {
  beforeEach(() => {
    mockReplace.mockReset();
    mockDismissTo.mockReset();
  });

  it('shows a completed transfer', async () => {
    useTransferStore.setState({
      outcome: { kind: 'success', receipt: { ...request, status: 'completed' } },
    });
    await render(<TransferResultScreen />);

    expect(screen.getByText('¡Transferencia exitosa!')).toBeTruthy();
    expect(screen.getByText('Valor transferido')).toBeTruthy();
    expect(screen.getByText('Exitosa')).toBeTruthy();

    await fireEvent.press(screen.getByText('Ver historial'));
    expect(mockDismissTo).toHaveBeenCalledWith('/transfer-history');
  });

  it('shows a scheduled transfer', async () => {
    useTransferStore.setState({
      outcome: { kind: 'success', receipt: { ...request, status: 'scheduled' } },
    });
    await render(<TransferResultScreen />);

    expect(screen.getByText('Transferencia programada')).toBeTruthy();
    expect(screen.getByText('Se ejecutará el')).toBeTruthy();
    expect(screen.getByText('Programada')).toBeTruthy();

    await fireEvent.press(screen.getByText('Volver al inicio'));
    expect(mockDismissTo).toHaveBeenCalledWith('/');
  });

  it('explains a connection failure and allows retrying', async () => {
    useTransferStore.setState({
      outcome: { kind: 'failure', request, error: new AppError('NETWORK', 'Sin conexión') },
    });
    await render(<TransferResultScreen />);

    expect(screen.getByText('No pudimos completar la transferencia')).toBeTruthy();
    expect(screen.getByText(/problema de conexión con el servidor/)).toBeTruthy();

    await fireEvent.press(screen.getByText('Intentar de nuevo'));
    expect(mockReplace).toHaveBeenCalledWith('/transfer/confirm');
  });

  it('redirects home when there is no outcome', async () => {
    useTransferStore.setState({ outcome: null });
    await render(<TransferResultScreen />);
    expect(screen.getByText('redirect:/')).toBeTruthy();
  });
});
