import React, { useState } from "react";
import { useCountdown } from "../useCountdown";

export const DateCountdown: React.FC = () => {
  // Default to a date 7 days in the future
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 7);

  const [targetDate, setTargetDate] = useState<Date>(defaultDate);

  const countdown = useCountdown({
    targetDate,
    onComplete: () => {
      console.log("Date countdown completed!");
    },
    autoStart: true,
  });

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(e.target.value);
    if (!isNaN(newDate.getTime())) {
      setTargetDate(newDate);
      countdown.restart();
    }
  };

  // Format date for input element
  const formatDateForInput = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  return (
    <div className="countdown-container">
      <h2>Date Countdown Example</h2>

      <div className="date-input">
        <label htmlFor="target-date">Target Date:</label>
        <input
          id="target-date"
          type="datetime-local"
          value={formatDateForInput(targetDate)}
          onChange={handleDateChange}
        />
      </div>

      <div className="countdown-display">
        <div className="time-display">
          <h3>Time Remaining:</h3>
          <div className="time large">{countdown.formatted.verbose}</div>
        </div>

        <div className="time-values">
          <div className="value-box">
            <span className="value">{countdown.values.years}</span>
            <span className="label">Years</span>
          </div>
          <div className="value-box">
            <span className="value">{countdown.values.months}</span>
            <span className="label">Months</span>
          </div>
          <div className="value-box">
            <span className="value">{countdown.values.days}</span>
            <span className="label">Days</span>
          </div>
          <div className="value-box">
            <span className="value">{countdown.values.hours}</span>
            <span className="label">Hours</span>
          </div>
          <div className="value-box">
            <span className="value">{countdown.values.minutes}</span>
            <span className="label">Minutes</span>
          </div>
          <div className="value-box">
            <span className="value">{countdown.values.seconds}</span>
            <span className="label">Seconds</span>
          </div>
        </div>
      </div>

      <div className="countdown-controls">
        <button onClick={countdown.start} disabled={countdown.isRunning}>
          Start
        </button>

        <button onClick={countdown.pause} disabled={!countdown.isRunning}>
          Pause
        </button>

        <button onClick={countdown.stop}>Reset</button>
      </div>

      <div className="countdown-status">
        Status:{" "}
        {countdown.isRunning
          ? "Running"
          : countdown.isComplete
          ? "Completed"
          : "Stopped"}
      </div>

      <style>{`
        .countdown-container {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
          max-width: 800px;
          margin: 0 auto;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          background-color: #ffffff;
        }

        h2 {
          text-align: center;
          color: #333;
          margin-bottom: 30px;
          font-size: 28px;
        }

        .date-input {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 30px;
        }

        .date-input label {
          font-size: 16px;
          font-weight: 500;
          min-width: 100px;
        }

        .date-input input {
          padding: 10px 15px;
          border: 1px solid #ddd;
          border-radius: 6px;
          flex-grow: 1;
          font-size: 16px;
        }

        .countdown-display {
          margin-bottom: 40px;
        }

        .time-display {
          text-align: center;
          padding: 20px;
          border-radius: 8px;
          background-color: #f8f9fa;
          margin-bottom: 30px;
        }

        .time-display h3 {
          margin-top: 0;
          font-size: 18px;
          color: #666;
          margin-bottom: 15px;
        }

        .time {
          font-size: 24px;
          font-weight: bold;
          color: #333;
        }

        .time.large {
          font-size: 32px;
          line-height: 1.4;
        }

        .time-values {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
          gap: 15px;
        }

        .value-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 15px 10px;
          background-color: #4a90e2;
          border-radius: 8px;
          color: white;
        }

        .value {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 5px;
        }

        .label {
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .countdown-controls {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-bottom: 30px;
        }

        button {
          padding: 12px 24px;
          background-color: #4a90e2;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background-color 0.2s;
          font-size: 16px;
          font-weight: 500;
        }

        button:hover {
          background-color: #3a80d2;
        }

        button:disabled {
          background-color: #cccccc;
          cursor: not-allowed;
        }

        .countdown-status {
          text-align: center;
          font-weight: bold;
          font-size: 18px;
          color: #555;
        }
      `}</style>
    </div>
  );
};
