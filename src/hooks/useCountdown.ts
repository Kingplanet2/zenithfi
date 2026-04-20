import { useState, useEffect } from "react";

interface CountdownResult {
  minutes: number;
  seconds: number;
  isExpired: boolean;
  totalSeconds: number;
  progress: number; // 0 to 100
}

export function useCountdown(expiresAt: Date | null): CountdownResult {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const totalDuration = 30 * 60; // 30 minutes in seconds

  useEffect(() => {
    if (!expiresAt) return;

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const expiry = new Date(expiresAt).getTime();
      const diff = Math.max(0, Math.floor((expiry - now) / 1000));
      setTimeLeft(diff);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isExpired = timeLeft === 0;
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;

  return { minutes, seconds, isExpired, totalSeconds: timeLeft, progress };
}