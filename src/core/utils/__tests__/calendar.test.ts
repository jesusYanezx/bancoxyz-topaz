import { addMonths, formatMonthYear, getMonthWeeks } from '@/core/utils/date';

const days = (weeks: (Date | null)[][]) => weeks.map((week) => week.map((date) => date?.getDate() ?? 0));

describe('calendar helpers', () => {
  it('builds Monday-first weeks for December 2026', () => {
    const weeks = days(getMonthWeeks(new Date(2026, 11, 22)));
    expect(weeks[0]).toEqual([0, 1, 2, 3, 4, 5, 6]);
    expect(weeks[weeks.length - 1]).toEqual([28, 29, 30, 31, 0, 0, 0]);
    expect(weeks).toHaveLength(5);
  });

  it('starts on Monday when the month begins on Sunday', () => {
    const weeks = days(getMonthWeeks(new Date(2026, 1, 1)));
    expect(weeks[0]).toEqual([0, 0, 0, 0, 0, 0, 1]);
  });

  it('moves between months and formats the title', () => {
    expect(formatMonthYear(new Date(2026, 11, 1))).toBe('Diciembre 2026');
    expect(formatMonthYear(addMonths(new Date(2026, 11, 22), 1))).toBe('Enero 2027');
  });
});
