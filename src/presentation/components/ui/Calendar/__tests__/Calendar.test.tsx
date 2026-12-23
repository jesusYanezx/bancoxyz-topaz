import { fireEvent, render, screen } from '@testing-library/react-native';

import { addDays, formatLongDate, startOfDay } from '@/core/utils/date';
import { Calendar } from '@/presentation/components/ui/Calendar';

describe('Calendar', () => {
  const today = startOfDay(new Date());

  it('selects an enabled day', async () => {
    const onSelect = jest.fn();
    const target = addDays(today, 1);
    await render(<Calendar value={null} onSelect={onSelect} minimumDate={today} />);

    if (target.getMonth() !== today.getMonth()) {
      await fireEvent.press(screen.getByLabelText('Mes siguiente'));
    }
    await fireEvent.press(screen.getByLabelText(formatLongDate(target)));

    const expected = `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}-${String(target.getDate()).padStart(2, '0')}`;
    expect(onSelect).toHaveBeenCalledWith(expected);
  });

  it('disables days before the minimum and the previous month', async () => {
    const onSelect = jest.fn();
    await render(<Calendar value={null} onSelect={onSelect} minimumDate={today} />);

    expect(screen.getByLabelText('Mes anterior')).toBeDisabled();
    expect(screen.getByLabelText(`Hoy, ${formatLongDate(today)}`)).toBeTruthy();

    if (today.getDate() > 1) {
      const yesterday = addDays(today, -1);
      await fireEvent.press(screen.getByLabelText(formatLongDate(yesterday)));
      expect(onSelect).not.toHaveBeenCalled();
    }
  });

  it('marks the selected day', async () => {
    await render(<Calendar value="2026-12-24" onSelect={jest.fn()} />);
    expect(screen.getByText('Diciembre 2026')).toBeTruthy();
    expect(screen.getByLabelText(formatLongDate(new Date(2026, 11, 24)))).toBeSelected();
  });
});
