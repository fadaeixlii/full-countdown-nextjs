import { useState, useEffect, useRef, useCallback } from "react";
import {
  UseCountdownOptions,
  UseCountdownReturn,
  FormattedValues,
} from "./types";
import {
  defaultLabels,
  calculateTimeValues,
  calculateTimeToDate,
  formatStandardTime,
  formatCompactTime,
  formatVerboseTime,
  formatCustomTime,
} from "./utils";

/**
 * A comprehensive and optimized countdown timer hook for Next.js
 *
 * @param options - Configuration options for the countdown
 * @returns Countdown state and control functions
 */
export const useCountdown = (
  options: UseCountdownOptions = {}
): UseCountdownReturn => {
  const {
    initialValue = 0,
    targetDate,
    onComplete,
    autoStart = true,
    updateInterval = 1000,
    labels: customLabels = {},
  } = options;

  // Merge default labels with custom labels
  const labels = { ...defaultLabels, ...customLabels };

  // Store the end time as a ref to avoid recalculations
  const endTimeRef = useRef<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const initialValueRef = useRef<number>(initialValue);
  const targetDateRef = useRef<Date | undefined>(targetDate);
  const onCompleteRef = useRef(onComplete);
  const updateIntervalRef = useRef<number>(updateInterval);

  // State for the countdown
  const [totalSeconds, setTotalSeconds] = useState<number>(() => {
    if (targetDate) {
      return calculateTimeToDate(targetDate);
    }
    return initialValue;
  });
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isComplete, setIsComplete] = useState<boolean>(false);

  // Update refs when props change
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    updateIntervalRef.current = updateInterval;
  }, [updateInterval]);

  useEffect(() => {
    initialValueRef.current = initialValue;
  }, [initialValue]);

  useEffect(() => {
    targetDateRef.current = targetDate;
    if (targetDate && !isRunning) {
      setTotalSeconds(calculateTimeToDate(targetDate));
    }
  }, [targetDate, isRunning]);

  // Calculate time values from total seconds
  const values = calculateTimeValues(totalSeconds);

  // Format time values for display
  const formatted: FormattedValues = {
    standard: formatStandardTime(values),
    compact: formatCompactTime(values, labels),
    verbose: formatVerboseTime(values, labels),
    custom: (template: string) => formatCustomTime(values, template),
  };

  // Calculate remaining time based on end time
  const calculateTimeRemaining = useCallback((): number => {
    if (!endTimeRef.current) return 0;

    if (targetDateRef.current) {
      return calculateTimeToDate(targetDateRef.current);
    }

    const now = Date.now();
    const diff = Math.round((endTimeRef.current - now) / 1000);
    return diff > 0 ? diff : 0;
  }, []);

  // Start the timer
  const start = useCallback(() => {
    if (isRunning || totalSeconds <= 0) return;

    // Set end time
    endTimeRef.current = Date.now() + totalSeconds * 1000;
    setIsRunning(true);
    setIsComplete(false);

    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Start new interval
    intervalRef.current = setInterval(() => {
      const remaining = calculateTimeRemaining();

      setTotalSeconds(remaining);

      if (remaining <= 0) {
        // Timer complete
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }

        setIsRunning(false);
        setIsComplete(true);

        if (onCompleteRef.current) {
          onCompleteRef.current();
        }
      }
    }, updateIntervalRef.current);
  }, [calculateTimeRemaining, isRunning, totalSeconds]);

  // Pause the timer
  const pause = useCallback(() => {
    if (!isRunning) return;

    // Clear interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // Update remaining seconds
    setTotalSeconds(calculateTimeRemaining());
    setIsRunning(false);
  }, [calculateTimeRemaining, isRunning]);

  // Stop the timer and reset to initial value
  const stop = useCallback(() => {
    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // Reset to initial value
    if (targetDateRef.current) {
      setTotalSeconds(calculateTimeToDate(targetDateRef.current));
    } else {
      setTotalSeconds(initialValueRef.current);
    }

    setIsRunning(false);
    setIsComplete(false);
    endTimeRef.current = null;
  }, []);

  // Restart the timer
  const restart = useCallback(
    (newValue?: number) => {
      // Clear any existing interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      // Reset state with optional new value
      let resetValue: number;

      if (newValue !== undefined) {
        resetValue = newValue;
      } else if (targetDateRef.current) {
        resetValue = calculateTimeToDate(targetDateRef.current);
      } else {
        resetValue = initialValueRef.current;
      }

      setTotalSeconds(resetValue);
      setIsRunning(false);
      setIsComplete(false);

      // Set new end time
      endTimeRef.current = Date.now() + resetValue * 1000;

      // Start timer
      setIsRunning(true);

      // Start new interval
      intervalRef.current = setInterval(() => {
        const remaining = calculateTimeRemaining();

        setTotalSeconds(remaining);

        if (remaining <= 0) {
          // Timer complete
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }

          setIsRunning(false);
          setIsComplete(true);

          if (onCompleteRef.current) {
            onCompleteRef.current();
          }
        }
      }, updateIntervalRef.current);
    },
    [calculateTimeRemaining]
  );

  // Set a new time value
  const setTime = useCallback((seconds: number) => {
    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setTotalSeconds(seconds);
    setIsRunning(false);
    setIsComplete(false);
    endTimeRef.current = null;
  }, []);

  // Start timer automatically if autoStart is true
  useEffect(() => {
    if (autoStart) {
      start();
    }

    // Clean up interval on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [autoStart, start]);

  return {
    values,
    formatted,
    isRunning,
    isComplete,
    start,
    pause,
    stop,
    restart,
    setTime,
  };
};
