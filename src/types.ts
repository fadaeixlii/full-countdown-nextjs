/**
 * Time unit labels for formatting
 */
export interface CountdownLabels {
  seconds: string;
  minutes: string;
  hours: string;
  days: string;
  weeks: string;
  months: string;
  years: string;
  // Short versions (for compact display)
  secondsShort: string;
  minutesShort: string;
  hoursShort: string;
  daysShort: string;
  weeksShort: string;
  monthsShort: string;
  yearsShort: string;
}

/**
 * Raw time values for the countdown
 */
export interface CountdownValues {
  total: number; // Total remaining seconds
  seconds: number;
  minutes: number;
  hours: number;
  days: number;
  weeks: number;
  months: number;
  years: number;
}

/**
 * Formatted time values for display
 */
export interface FormattedValues {
  /** Standard format (MM:SS or HH:MM:SS) */
  standard: string;
  /** Compact format (1d 2h 3m 4s) */
  compact: string;
  /** Verbose format (1 day, 2 hours, 3 minutes, 4 seconds) */
  verbose: string;
  /** Custom format based on provided template */
  custom: (template: string) => string;
}

/**
 * Options for the useCountdown hook
 */
export interface UseCountdownOptions {
  /** Initial value in seconds */
  initialValue?: number;
  /** Target date to count down to (overrides initialValue) */
  targetDate?: Date;
  /** Callback function when countdown completes */
  onComplete?: () => void;
  /** Whether to start the timer automatically */
  autoStart?: boolean;
  /** Update interval in milliseconds */
  updateInterval?: number;
  /** Custom labels for time units */
  labels?: Partial<CountdownLabels>;
}

/**
 * Return value of the useCountdown hook
 */
export interface UseCountdownReturn {
  /** Raw time values */
  values: CountdownValues;
  /** Formatted time strings */
  formatted: FormattedValues;
  /** Whether the countdown is currently running */
  isRunning: boolean;
  /** Whether the countdown has completed */
  isComplete: boolean;
  /** Start the countdown */
  start: () => void;
  /** Pause the countdown */
  pause: () => void;
  /** Stop the countdown and reset to initial value */
  stop: () => void;
  /** Restart with optional new value */
  restart: (newValue?: number) => void;
  /** Set a new time value */
  setTime: (seconds: number) => void;
}
