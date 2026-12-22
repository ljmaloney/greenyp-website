export interface TimeParts {
  hour: string;
  minute: string;
  period: string;
}

/** Splits a time such as "08:30 PM". The hour has no leading zero. Returns null if the text is not a time. */
export const parseTime = (value: string, defaultPeriod: 'AM' | 'PM'): TimeParts | null => {
  const match = value.match(/^(\d{1,2}):(\d{2})\s?(AM|PM)?$/i);
  if (!match) return null;
  const [, hour, minute, period] = match;
  return { hour: String(Number(hour)), minute, period: period?.toUpperCase() || defaultPeriod };
};

/** Formats time parts as "08:30 PM", the format the API is sent. */
export const formatTime = ({ hour, minute, period }: TimeParts): string =>
  `${hour.padStart(2, '0')}:${minute} ${period}`;

export const normalizeTime = (value: string, defaultPeriod: 'AM' | 'PM'): string => {
  const parts = parseTime(value, defaultPeriod);
  return parts ? formatTime(parts) : value;
};
