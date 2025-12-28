import { useEffect, useState } from "react";

// Dec 23, 2025 – 11:59 PM EST
const DRAW_CLOSE_TIME = new Date("2025-12-23T04:59:59Z");

function getTimeLeft() {
  const now = new Date();
  const diff = DRAW_CLOSE_TIME - now;

  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  /* ✅ DRAW CLOSED */
  if (!timeLeft) {
    return (
      <p className="draw-closed">
        🎉 Draw Closed
      </p>
    );
  }

  /* ⏳ COUNTDOWN */
  return (
    <p className="countdown-text">
      <span className="countdown-icon">⏳</span>
      <span className="text-shimmer">
        Time Left to Enter Draw:{" "}
        {timeLeft.days}D {timeLeft.hours}H{" "}
        {timeLeft.minutes}M {timeLeft.seconds}S
      </span>
    </p>
  );
}

export default CountdownTimer;
