import { LOCALE } from '@/core/constants/app';

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export const parseIsoDate = (value: string): Date => {
  const match = ISO_DATE_PATTERN.exec(value);
  if (!match) return new Date(value);
  const [, year, month, day] = match;
  return new Date(Number(year), Number(month) - 1, Number(day));
};

export const toIsoDate = (date: Date): string => {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
};

const toDate = (value: Date | string): Date =>
  typeof value === 'string' ? parseIsoDate(value) : value;

const capitalize = (value: string): string => value.charAt(0).toUpperCase() + value.slice(1);

export const formatDate = (value: Date | string): string =>
  new Intl.DateTimeFormat(LOCALE, { year: 'numeric', month: 'short', day: 'numeric' })
    .format(toDate(value))
    .replace(/\./g, '')
    .replace(/ de /g, ' ');

export const formatLongDate = (value: Date | string): string =>
  capitalize(
    new Intl.DateTimeFormat(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' }).format(
      toDate(value),
    ),
  );

export const formatWeekdayDate = (value: Date | string): string =>
  new Intl.DateTimeFormat(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' }).format(
    toDate(value),
  );

export const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const startOfDay = (value: Date): Date =>
  new Date(value.getFullYear(), value.getMonth(), value.getDate());

export const addDays = (value: Date, days: number): Date =>
  new Date(value.getFullYear(), value.getMonth(), value.getDate() + days);

export const startOfMonth = (value: Date): Date => new Date(value.getFullYear(), value.getMonth(), 1);

export const endOfMonth = (value: Date): Date =>
  new Date(value.getFullYear(), value.getMonth() + 1, 0);

const formatDayMonth = (value: Date): string =>
  new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'short' })
    .format(value)
    .replace(/\./g, '')
    .replace(/ de /g, ' ');

export const formatDateRange = (from: string, to: string): string => {
  const start = parseIsoDate(from);
  const end = parseIsoDate(to);
  if (start.getFullYear() !== end.getFullYear()) {
    return `${formatDate(start)} – ${formatDate(end)}`;
  }
  if (start.getMonth() === end.getMonth()) {
    return `${start.getDate()} – ${formatDayMonth(end)}`;
  }
  return `${formatDayMonth(start)} – ${formatDayMonth(end)}`;
};

export const addMonths = (value: Date, months: number): Date =>
  new Date(value.getFullYear(), value.getMonth() + months, 1);

export const isSameMonth = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

export const formatMonthYear = (value: Date): string =>
  capitalize(
    new Intl.DateTimeFormat(LOCALE, { month: 'long', year: 'numeric' })
      .format(value)
      .replace(/ de /g, ' '),
  );

export const WEEKDAY_INITIALS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'] as const;

export const getMonthWeeks = (month: Date): (Date | null)[][] => {
  const first = startOfMonth(month);
  const leading = (first.getDay() + 6) % 7;
  const days = endOfMonth(month).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: leading }, () => null),
    ...Array.from({ length: days }, (_, index) => addDays(first, index)),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, week) =>
    cells.slice(week * 7, week * 7 + 7),
  );
};
