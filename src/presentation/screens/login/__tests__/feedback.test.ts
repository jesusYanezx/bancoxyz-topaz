import { AppError } from '@/domain/errors/AppError';
import { getLoginFeedback } from '@/presentation/screens/login/feedback';

describe('getLoginFeedback', () => {
  it('shows invalid credentials as an error banner', () => {
    const feedback = getLoginFeedback(new AppError('INVALID_CREDENTIALS', 'x', 401), false);
    expect(feedback).toMatchObject({ variant: 'error', title: 'Correo o contraseña incorrectos' });
  });

  it('shows a connection message for network errors', () => {
    const feedback = getLoginFeedback(new AppError('NETWORK', 'x'), false);
    expect(feedback?.title).toBe('No pudimos conectar con el servidor');
  });

  it('shows the expired session warning when there is no error', () => {
    expect(getLoginFeedback(null, true)).toMatchObject({ variant: 'warning' });
  });

  it('prioritizes the request error over the expired session', () => {
    const feedback = getLoginFeedback(new AppError('SERVER', 'x', 500), true);
    expect(feedback?.variant).toBe('error');
  });

  it('shows nothing by default', () => {
    expect(getLoginFeedback(null, false)).toBeNull();
  });
});
