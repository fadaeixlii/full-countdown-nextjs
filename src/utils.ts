import { CountdownLabels, CountdownValues } from "./types";

/**
 * Default labels for time units
 */
export const defaultLabels: CountdownLabels = {
  seconds: "seconds",
  minutes: "minutes",
  hours: "hours",
  days: "days",
  weeks: "weeks",
  months: "months",
  years: "years",
  secondsShort: "s",
  minutesShort: "m",
  hoursShort: "h",
  daysShort: "d",
  weeksShort: "w",
  monthsShort: "mo",
  yearsShort: "y",
};

/**
 * Calculate the time difference between now and a target date in seconds
 */
export const calculateTimeToDate = (targetDate: Date): number => {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  return Math.max(0, Math.floor(diff / 1000));
};

/**
 * Calculate time values from total seconds
 */
export const calculateTimeValues = (totalSeconds: number): CountdownValues => {
  // Constants for time unit conversions
  const SECONDS_IN_MINUTE = 60;
  const SECONDS_IN_HOUR = 60 * 60;
  const SECONDS_IN_DAY = 24 * 60 * 60;
  const SECONDS_IN_WEEK = 7 * 24 * 60 * 60;
  const SECONDS_IN_MONTH = 30 * 24 * 60 * 60; // Approximate
  const SECONDS_IN_YEAR = 365 * 24 * 60 * 60; // Approximate

  // Calculate each time unit
  const years = Math.floor(totalSeconds / SECONDS_IN_YEAR);
  const remainingAfterYears = totalSeconds % SECONDS_IN_YEAR;

  const months = Math.floor(remainingAfterYears / SECONDS_IN_MONTH);
  const remainingAfterMonths = remainingAfterYears % SECONDS_IN_MONTH;

  const weeks = Math.floor(remainingAfterMonths / SECONDS_IN_WEEK);
  const remainingAfterWeeks = remainingAfterMonths % SECONDS_IN_WEEK;

  const days = Math.floor(remainingAfterWeeks / SECONDS_IN_DAY);
  const remainingAfterDays = remainingAfterWeeks % SECONDS_IN_DAY;

  const hours = Math.floor(remainingAfterDays / SECONDS_IN_HOUR);
  const remainingAfterHours = remainingAfterDays % SECONDS_IN_HOUR;

  const minutes = Math.floor(remainingAfterHours / SECONDS_IN_MINUTE);
  const seconds = remainingAfterHours % SECONDS_IN_MINUTE;

  return {
    total: totalSeconds,
    seconds,
    minutes,
    hours,
    days,
    weeks,
    months,
    years,
  };
};

/**
 * Format time values as standard time string (HH:MM:SS or MM:SS)
 */
export const formatStandardTime = (values: CountdownValues): string => {
  const { hours, minutes, seconds } = values;

  const formattedMinutes = minutes.toString().padStart(2, "0");
  const formattedSeconds = seconds.toString().padStart(2, "0");

  if (
    hours > 0 ||
    values.days > 0 ||
    values.weeks > 0 ||
    values.months > 0 ||
    values.years > 0
  ) {
    const formattedHours = hours.toString().padStart(2, "0");
    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  }

  return `${formattedMinutes}:${formattedSeconds}`;
};

/**
 * Format time values as compact string (1d 2h 3m 4s)
 */
export const formatCompactTime = (
  values: CountdownValues,
  labels: CountdownLabels
): string => {
  const { years, months, weeks, days, hours, minutes, seconds } = values;

  const parts: string[] = [];

  if (years > 0) parts.push(`${years}${labels.yearsShort}`);
  if (months > 0) parts.push(`${months}${labels.monthsShort}`);
  if (weeks > 0) parts.push(`${weeks}${labels.weeksShort}`);
  if (days > 0) parts.push(`${days}${labels.daysShort}`);
  if (hours > 0) parts.push(`${hours}${labels.hoursShort}`);
  if (minutes > 0) parts.push(`${minutes}${labels.minutesShort}`);
  if (seconds > 0 || parts.length === 0)
    parts.push(`${seconds}${labels.secondsShort}`);

  return parts.join(" ");
};

/**
 * Format time values as verbose string (1 day, 2 hours, 3 minutes, 4 seconds)
 */
export const formatVerboseTime = (
  values: CountdownValues,
  labels: CountdownLabels
): string => {
  const { years, months, weeks, days, hours, minutes, seconds } = values;

  const parts: string[] = [];

  if (years > 0)
    parts.push(
      `${years} ${years === 1 ? labels.years.replace(/s$/, "") : labels.years}`
    );
  if (months > 0)
    parts.push(
      `${months} ${
        months === 1 ? labels.months.replace(/s$/, "") : labels.months
      }`
    );
  if (weeks > 0)
    parts.push(
      `${weeks} ${weeks === 1 ? labels.weeks.replace(/s$/, "") : labels.weeks}`
    );
  if (days > 0)
    parts.push(
      `${days} ${days === 1 ? labels.days.replace(/s$/, "") : labels.days}`
    );
  if (hours > 0)
    parts.push(
      `${hours} ${hours === 1 ? labels.hours.replace(/s$/, "") : labels.hours}`
    );
  if (minutes > 0)
    parts.push(
      `${minutes} ${
        minutes === 1 ? labels.minutes.replace(/s$/, "") : labels.minutes
      }`
    );
  if (seconds > 0 || parts.length === 0)
    parts.push(
      `${seconds} ${
        seconds === 1 ? labels.seconds.replace(/s$/, "") : labels.seconds
      }`
    );

  if (parts.length === 1) {
    return parts[0];
  } else if (parts.length === 2) {
    return parts.join(" and ");
  } else {
    const lastPart = parts.pop();
    return `${parts.join(", ")}, and ${lastPart}`;
  }
};

/**
 * Format time using a custom template
 * Supported placeholders:
 * - %Y: years
 * - %M: months
 * - %W: weeks
 * - %D: days
 * - %H: hours
 * - %m: minutes
 * - %s: seconds
 * - %t: total seconds
 */
export const formatCustomTime = (
  values: CountdownValues,
  template: string
): string => {
  const { years, months, weeks, days, hours, minutes, seconds, total } = values;

  return template
    .replace(/%Y/g, years.toString())
    .replace(/%M/g, months.toString())
    .replace(/%W/g, weeks.toString())
    .replace(/%D/g, days.toString())
    .replace(/%H/g, hours.toString().padStart(2, "0"))
    .replace(/%m/g, minutes.toString().padStart(2, "0"))
    .replace(/%s/g, seconds.toString().padStart(2, "0"))
    .replace(/%t/g, total.toString());
};
