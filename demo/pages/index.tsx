import React, { useState } from "react";
import { useCountdown, CountdownLabels } from "full-countdown-nextjs";
import styles from "../styles/Home.module.css";

const englishLabels: CountdownLabels = {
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

const dutchLabels: CountdownLabels = {
  seconds: "seconden",
  minutes: "minuten",
  hours: "uren",
  days: "dagen",
  weeks: "weken",
  months: "maanden",
  years: "jaren",
  secondsShort: "s",
  minutesShort: "m",
  hoursShort: "u",
  daysShort: "d",
  weeksShort: "w",
  monthsShort: "mnd",
  yearsShort: "j",
};

export default function Home() {
  const [countdownType, setCountdownType] = useState<"timer" | "date">("timer");
  const [language, setLanguage] = useState<"en" | "nl">("en");
  const [initialSeconds, setInitialSeconds] = useState(3600); // 1 hour
  const [targetDate, setTargetDate] = useState<string>(
    new Date(new Date().getTime() + 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 16)
  );

  const countdown = useCountdown({
    initialValue: countdownType === "timer" ? initialSeconds : undefined,
    targetDate: countdownType === "date" ? new Date(targetDate) : undefined,
    labels: language === "en" ? englishLabels : dutchLabels,
    autoStart: true,
  });

  const handleSecondsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 0) {
      setInitialSeconds(value);
      if (countdownType === "timer") {
        countdown.setTime(value);
      }
    }
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTargetDate(e.target.value);
    if (countdownType === "date") {
      countdown.restart();
    }
  };

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>Full Countdown for Next.js</h1>

        <div className={styles.card}>
          <div className={styles.controls}>
            <div className={styles.controlGroup}>
              <button
                className={`${styles.button} ${
                  countdownType === "timer" ? styles.active : ""
                }`}
                onClick={() => setCountdownType("timer")}
              >
                Timer Mode
              </button>
              <button
                className={`${styles.button} ${
                  countdownType === "date" ? styles.active : ""
                }`}
                onClick={() => setCountdownType("date")}
              >
                Date Mode
              </button>
            </div>

            <div className={styles.controlGroup}>
              <button
                className={`${styles.button} ${
                  language === "en" ? styles.active : ""
                }`}
                onClick={() => setLanguage("en")}
              >
                English
              </button>
              <button
                className={`${styles.button} ${
                  language === "nl" ? styles.active : ""
                }`}
                onClick={() => setLanguage("nl")}
              >
                Dutch
              </button>
            </div>
          </div>

          {countdownType === "timer" ? (
            <div className={styles.inputGroup}>
              <label htmlFor="seconds">Initial Seconds:</label>
              <input
                id="seconds"
                type="number"
                value={initialSeconds}
                onChange={handleSecondsChange}
                min="0"
              />
            </div>
          ) : (
            <div className={styles.inputGroup}>
              <label htmlFor="targetDate">Target Date:</label>
              <input
                id="targetDate"
                type="datetime-local"
                value={targetDate}
                onChange={handleDateChange}
              />
            </div>
          )}

          <div className={styles.countdownDisplay}>
            <div className={styles.displayRow}>
              <span className={styles.label}>Standard:</span>
              <span className={styles.value}>
                {countdown.formatted.standard}
              </span>
            </div>
            <div className={styles.displayRow}>
              <span className={styles.label}>Compact:</span>
              <span className={styles.value}>
                {countdown.formatted.compact}
              </span>
            </div>
            <div className={styles.displayRow}>
              <span className={styles.label}>Verbose:</span>
              <span className={styles.value}>
                {countdown.formatted.verbose}
              </span>
            </div>
            <div className={styles.displayRow}>
              <span className={styles.label}>Custom:</span>
              <span className={styles.value}>
                {countdown.formatted.custom("%D days, %H:%m:%s")}
              </span>
            </div>
          </div>

          <div className={styles.rawValues}>
            <h3>Raw Values:</h3>
            <div className={styles.rawValuesGrid}>
              <div>Years: {countdown.values.years}</div>
              <div>Months: {countdown.values.months}</div>
              <div>Weeks: {countdown.values.weeks}</div>
              <div>Days: {countdown.values.days}</div>
              <div>Hours: {countdown.values.hours}</div>
              <div>Minutes: {countdown.values.minutes}</div>
              <div>Seconds: {countdown.values.seconds}</div>
              <div>Total Seconds: {countdown.values.total}</div>
            </div>
          </div>

          <div className={styles.buttonGroup}>
            <button
              className={styles.button}
              onClick={countdown.start}
              disabled={countdown.isRunning}
            >
              Start
            </button>
            <button
              className={styles.button}
              onClick={countdown.pause}
              disabled={!countdown.isRunning}
            >
              Pause
            </button>
            <button className={styles.button} onClick={countdown.stop}>
              Stop
            </button>
            <button
              className={styles.button}
              onClick={() => countdown.restart()}
            >
              Restart
            </button>
          </div>

          <div className={styles.status}>
            Status:{" "}
            {countdown.isComplete
              ? "Complete"
              : countdown.isRunning
              ? "Running"
              : "Paused"}
          </div>
        </div>

        <div className={styles.grid}>
          <a
            href="https://github.com/username/full-countdown-nextjs"
            className={styles.card}
          >
            <h2>Documentation &rarr;</h2>
            <p>
              Find in-depth information about Full Countdown features and API.
            </p>
          </a>

          <a
            href="https://github.com/username/full-countdown-nextjs/tree/main/examples"
            className={styles.card}
          >
            <h2>Examples &rarr;</h2>
            <p>Discover more examples of how to use Full Countdown.</p>
          </a>
        </div>
      </main>

      <footer className={styles.footer}>
        <a
          href="https://github.com/username/full-countdown-nextjs"
          target="_blank"
          rel="noopener noreferrer"
        >
          Full Countdown for Next.js
        </a>
      </footer>
    </div>
  );
}
