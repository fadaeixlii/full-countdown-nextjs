import React, { useState } from "react";
import { useCountdown } from "../useCountdown";

// Example component showing how to use the countdown hook in a Next.js app
const NextJsExample: React.FC = () => {
  // Example with custom labels (including internationalization)
  const customLabels = {
    seconds: "seconds",
    minutes: "minutes",
    hours: "hours",
    days: "days",
    weeks: "weeks",
    months: "months",
    years: "years",
    // Short versions
    secondsShort: "s",
    minutesShort: "m",
    hoursShort: "h",
    daysShort: "d",
    weeksShort: "w",
    monthsShort: "mo",
    yearsShort: "y",
  };

  // For Dutch language example
  const dutchLabels = {
    seconds: "seconden",
    minutes: "minuten",
    hours: "uren",
    days: "dagen",
    weeks: "weken",
    months: "maanden",
    years: "jaren",
    // Short versions
    secondsShort: "s",
    minutesShort: "m",
    hoursShort: "u",
    daysShort: "d",
    weeksShort: "w",
    monthsShort: "mnd",
    yearsShort: "j",
  };

  const [useDutch, setUseDutch] = useState(false);
  const [countdownType, setCountdownType] = useState<"timer" | "date">("timer");

  // New Year's Eve example
  const newYearsEve = new Date("2025-12-31T23:59:59");

  // Use the countdown hook with different configurations based on type
  const countdown = useCountdown({
    initialValue: 3600, // 1 hour
    targetDate: countdownType === "date" ? newYearsEve : undefined,
    labels: useDutch ? dutchLabels : customLabels,
    autoStart: true,
    updateInterval: 1000, // Update every second
    onComplete: () => {
      console.log("Countdown finished!");
    },
  });

  return (
    <div className="container">
      <h1 className="title">Next.js Countdown Example</h1>

      <div className="settings">
        <div className="setting-group">
          <label>Countdown Type:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                checked={countdownType === "timer"}
                onChange={() => setCountdownType("timer")}
              />
              Timer (1 hour)
            </label>
            <label>
              <input
                type="radio"
                checked={countdownType === "date"}
                onChange={() => setCountdownType("date")}
              />
              Date (New Year&apos;s Eve)
            </label>
          </div>
        </div>

        <div className="setting-group">
          <label>Language:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                checked={!useDutch}
                onChange={() => setUseDutch(false)}
              />
              English
            </label>
            <label>
              <input
                type="radio"
                checked={useDutch}
                onChange={() => setUseDutch(true)}
              />
              Dutch
            </label>
          </div>
        </div>
      </div>

      <div className="countdown-section">
        <div className="countdown-box">
          <h2>Standard Format</h2>
          <div className="countdown-value">{countdown.formatted.standard}</div>
        </div>

        <div className="countdown-box">
          <h2>Compact Format</h2>
          <div className="countdown-value">{countdown.formatted.compact}</div>
        </div>

        <div className="countdown-box">
          <h2>Verbose Format</h2>
          <div className="countdown-value">{countdown.formatted.verbose}</div>
        </div>

        <div className="countdown-box">
          <h2>Custom Format</h2>
          <div className="countdown-value">
            {countdown.formatted.custom("%D days %H:%m:%s")}
          </div>
        </div>
      </div>

      <div className="raw-values">
        <h2>Raw Values</h2>
        <div className="values-grid">
          <div className="value-item">
            <span className="value-label">Years:</span>
            <span className="value-number">{countdown.values.years}</span>
          </div>
          <div className="value-item">
            <span className="value-label">Months:</span>
            <span className="value-number">{countdown.values.months}</span>
          </div>
          <div className="value-item">
            <span className="value-label">Weeks:</span>
            <span className="value-number">{countdown.values.weeks}</span>
          </div>
          <div className="value-item">
            <span className="value-label">Days:</span>
            <span className="value-number">{countdown.values.days}</span>
          </div>
          <div className="value-item">
            <span className="value-label">Hours:</span>
            <span className="value-number">{countdown.values.hours}</span>
          </div>
          <div className="value-item">
            <span className="value-label">Minutes:</span>
            <span className="value-number">{countdown.values.minutes}</span>
          </div>
          <div className="value-item">
            <span className="value-label">Seconds:</span>
            <span className="value-number">{countdown.values.seconds}</span>
          </div>
          <div className="value-item">
            <span className="value-label">Total Seconds:</span>
            <span className="value-number">{countdown.values.total}</span>
          </div>
        </div>
      </div>

      <div className="controls">
        <button
          onClick={countdown.start}
          disabled={countdown.isRunning}
          className="control-button"
        >
          Start
        </button>
        <button
          onClick={countdown.pause}
          disabled={!countdown.isRunning}
          className="control-button"
        >
          Pause
        </button>
        <button onClick={countdown.stop} className="control-button">
          Stop
        </button>
        <button onClick={() => countdown.restart()} className="control-button">
          Restart
        </button>
        <button
          onClick={() => countdown.setTime(7200)} // Set to 2 hours
          className="control-button"
        >
          Set to 2 Hours
        </button>
      </div>

      <div className="status">
        <div
          className={`status-indicator ${
            countdown.isRunning
              ? "running"
              : countdown.isComplete
              ? "complete"
              : "stopped"
          }`}
        >
          Status:{" "}
          {countdown.isRunning
            ? "Running"
            : countdown.isComplete
            ? "Complete"
            : "Stopped"}
        </div>
      </div>

      <style>{`
        .container {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
          color: #333;
          background-color: #f9f9f9;
          border-radius: 10px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .title {
          text-align: center;
          margin-bottom: 2rem;
          color: #2563eb;
        }

        .settings {
          display: flex;
          flex-wrap: wrap;
          gap: 2rem;
          margin-bottom: 2rem;
          padding: 1rem;
          background-color: #f0f4f8;
          border-radius: 8px;
        }

        .setting-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .setting-group > label {
          font-weight: 600;
        }

        .radio-group {
          display: flex;
          gap: 1rem;
        }

        .radio-group label {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          cursor: pointer;
        }

        .countdown-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .countdown-box {
          background-color: white;
          padding: 1.5rem;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          text-align: center;
        }

        .countdown-box h2 {
          margin-top: 0;
          font-size: 1rem;
          color: #666;
          margin-bottom: 1rem;
        }

        .countdown-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2563eb;
        }

        .raw-values {
          background-color: white;
          padding: 1.5rem;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          margin-bottom: 2rem;
        }

        .raw-values h2 {
          margin-top: 0;
          font-size: 1.2rem;
          color: #666;
          margin-bottom: 1rem;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
        }

        .value-item {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem;
          background-color: #f0f4f8;
          border-radius: 4px;
        }

        .value-label {
          font-weight: 500;
        }

        .value-number {
          font-weight: 700;
          color: #2563eb;
        }

        .controls {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
          margin-bottom: 2rem;
          justify-content: center;
        }

        .control-button {
          padding: 0.8rem 1.5rem;
          background-color: #2563eb;
          color: white;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .control-button:hover {
          background-color: #1d4ed8;
        }

        .control-button:disabled {
          background-color: #cbd5e1;
          cursor: not-allowed;
        }

        .status {
          text-align: center;
        }

        .status-indicator {
          display: inline-block;
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          font-weight: 600;
        }

        .status-indicator.running {
          background-color: #22c55e;
          color: white;
        }

        .status-indicator.complete {
          background-color: #f59e0b;
          color: white;
        }

        .status-indicator.stopped {
          background-color: #64748b;
          color: white;
        }
      `}</style>
    </div>
  );
};

export default NextJsExample;
