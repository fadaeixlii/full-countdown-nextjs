import { renderHook, act } from "@testing-library/react-hooks";
import { useCountdown } from "./useCountdown";

// Mock timers
jest.useFakeTimers();

describe("useCountdown", () => {
  beforeEach(() => {
    jest.clearAllTimers();
  });

  test("initializes with provided value", () => {
    const { result } = renderHook(() =>
      useCountdown({
        initialValue: 60,
        autoStart: false,
      })
    );

    expect(result.current.values.total).toBe(60);
    expect(result.current.values.minutes).toBe(1);
    expect(result.current.values.seconds).toBe(0);
    expect(result.current.isRunning).toBe(false);
    expect(result.current.isComplete).toBe(false);
  });

  test("starts countdown automatically when autoStart is true", () => {
    const { result } = renderHook(() =>
      useCountdown({
        initialValue: 60,
        autoStart: true,
      })
    );

    expect(result.current.isRunning).toBe(true);
  });

  test("counts down correctly", () => {
    const { result } = renderHook(() =>
      useCountdown({
        initialValue: 60,
        autoStart: true,
      })
    );

    // Fast-forward 10 seconds
    act(() => {
      jest.advanceTimersByTime(10000);
    });

    expect(result.current.values.total).toBe(50);

    // Fast-forward another 50 seconds
    act(() => {
      jest.advanceTimersByTime(50000);
    });

    expect(result.current.values.total).toBe(0);
    expect(result.current.isRunning).toBe(false);
    expect(result.current.isComplete).toBe(true);
  });

  test("pause and resume work correctly", () => {
    const { result } = renderHook(() =>
      useCountdown({
        initialValue: 60,
        autoStart: true,
      })
    );

    // Fast-forward 10 seconds
    act(() => {
      jest.advanceTimersByTime(10000);
    });

    // Pause
    act(() => {
      result.current.pause();
    });

    expect(result.current.isRunning).toBe(false);
    expect(result.current.values.total).toBe(50);

    // Fast-forward 10 more seconds (should not affect the countdown)
    act(() => {
      jest.advanceTimersByTime(10000);
    });

    expect(result.current.values.total).toBe(50);

    // Resume
    act(() => {
      result.current.start();
    });

    expect(result.current.isRunning).toBe(true);

    // Fast-forward 10 more seconds
    act(() => {
      jest.advanceTimersByTime(10000);
    });

    expect(result.current.values.total).toBe(40);
  });

  test("restart works correctly", () => {
    const { result } = renderHook(() =>
      useCountdown({
        initialValue: 60,
        autoStart: true,
      })
    );

    // Fast-forward 10 seconds
    act(() => {
      jest.advanceTimersByTime(10000);
    });

    expect(result.current.values.total).toBe(50);

    // Restart
    act(() => {
      result.current.restart();
    });

    expect(result.current.values.total).toBe(60);
    expect(result.current.isRunning).toBe(true);

    // Restart with new value
    act(() => {
      result.current.restart(30);
    });

    expect(result.current.values.total).toBe(30);
    expect(result.current.isRunning).toBe(true);
  });

  test("stop works correctly", () => {
    const { result } = renderHook(() =>
      useCountdown({
        initialValue: 60,
        autoStart: true,
      })
    );

    // Fast-forward 10 seconds
    act(() => {
      jest.advanceTimersByTime(10000);
    });

    expect(result.current.values.total).toBe(50);

    // Stop
    act(() => {
      result.current.stop();
    });

    expect(result.current.values.total).toBe(60);
    expect(result.current.isRunning).toBe(false);
    expect(result.current.isComplete).toBe(false);
  });

  test("setTime works correctly", () => {
    const { result } = renderHook(() =>
      useCountdown({
        initialValue: 60,
        autoStart: true,
      })
    );

    // Fast-forward 10 seconds
    act(() => {
      jest.advanceTimersByTime(10000);
    });

    // Set new time
    act(() => {
      result.current.setTime(120);
    });

    expect(result.current.values.total).toBe(120);
    expect(result.current.isRunning).toBe(false);

    // Start again
    act(() => {
      result.current.start();
    });

    expect(result.current.isRunning).toBe(true);

    // Fast-forward 20 seconds
    act(() => {
      jest.advanceTimersByTime(20000);
    });

    expect(result.current.values.total).toBe(100);
  });

  test("onComplete callback is called", () => {
    const onComplete = jest.fn();

    const { result } = renderHook(() =>
      useCountdown({
        initialValue: 5,
        autoStart: true,
        onComplete,
      })
    );

    // Fast-forward 5 seconds
    act(() => {
      jest.advanceTimersByTime(5000);
    });

    expect(result.current.isComplete).toBe(true);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  test("formats time correctly", () => {
    const { result } = renderHook(() =>
      useCountdown({
        initialValue: 3661, // 1 hour, 1 minute, 1 second
        autoStart: false,
      })
    );

    expect(result.current.formatted.standard).toBe("01:01:01");
    expect(result.current.formatted.compact).toBe("1h 1m 1s");
    expect(result.current.formatted.verbose).toBe(
      "1 hour, 1 minute, and 1 second"
    );
    expect(result.current.formatted.custom("%H:%m:%s")).toBe("01:01:01");
  });

  test("handles target date correctly", () => {
    // Set a target date 10 seconds in the future
    const targetDate = new Date();
    targetDate.setSeconds(targetDate.getSeconds() + 10);

    const { result } = renderHook(() =>
      useCountdown({
        targetDate,
        autoStart: true,
      })
    );

    expect(result.current.values.total).toBeLessThanOrEqual(10);
    expect(result.current.values.total).toBeGreaterThan(8);

    // Fast-forward 10 seconds
    act(() => {
      jest.advanceTimersByTime(10000);
    });

    expect(result.current.values.total).toBe(0);
    expect(result.current.isComplete).toBe(true);
  });
});
