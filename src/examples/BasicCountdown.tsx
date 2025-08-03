import React, { useState } from "react";
import { useCountdown } from "../useCountdown";

export const BasicCountdown: React.FC = () => {
  const [inputTime, setInputTime] = useState<number>(60);

  const countdown = useCountdown({
    initialValue: inputTime,
    onComplete: () => {
      console.log("Countdown completed!");
    },
    autoStart: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 0) {
      setInputTime(value);
      countdown.setTime(value);
    }
  };

  return (
    <div className="countdown-container">
      <h2>Basic Countdown Example</h2>

      <div className="countdown-display">
        <div className="time-display">
          <h3>Standard Format:</h3>
          <div className="time">{countdown.formatted.standard}</div>
        </div>

        <div className="time-display">
          <h3>Compact Format:</h3>
          <div className="time">{countdown.formatted.compact}</div>
        </div>

        <div className="time-display">
          <h3>Verbose Format:</h3>
          <div className="time">{countdown.formatted.verbose}</div>
        </div>

        <div className="time-display">
          <h3>Custom Format:</h3>
          <div className="time">
            {countdown.formatted.custom("%H hours %m minutes %s seconds")}
          </div>
        </div>
      </div>

      <div className="countdown-controls">
        <div className="input-control">
          <label htmlFor="time-input">Set Time (seconds):</label>
          <input
            id="time-input"
            type="number"
            min="0"
            value={inputTime}
            onChange={handleInputChange}
          />
        </div>

        <div className="button-controls">
          <button onClick={countdown.start} disabled={countdown.isRunning}>
            Start
          </button>

          <button onClick={countdown.pause} disabled={!countdown.isRunning}>
            Pause
          </button>

          <button onClick={countdown.stop}>Stop</button>

          <button onClick={() => countdown.restart()}>Restart</button>
        </div>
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
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          background-color: #ffffff;
        }

        h2 {
          text-align: center;
          color: #333;
          margin-bottom: 20px;
        }

        .countdown-display {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .time-display {
          text-align: center;
          padding: 15px;
          border-radius: 6px;
          background-color: #f8f9fa;
        }

        .time-display h3 {
          margin-top: 0;
          font-size: 16px;
          color: #666;
        }

        .time {
          font-size: 24px;
          font-weight: bold;
          color: #333;
        }

        .countdown-controls {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-bottom: 20px;
        }

        .input-control {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .input-control label {
          min-width: 150px;
        }

        .input-control input {
          padding: 8px;
          border: 1px solid #ddd;
          border-radius: 4px;
          width: 100px;
        }

        .button-controls {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        button {
          padding: 8px 16px;
          background-color: #4a90e2;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: background-color 0.2s;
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
          margin-top: 20px;
        }
      `}</style>
    </div>
  );
};
