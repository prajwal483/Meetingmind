import { useState, useEffect, useRef } from 'react';

// Calculates real-time meeting cost based on attendee hourly rates
export function useCostTimer(attendees, running = true) {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  // Total cost per minute (sum of all hourly rates / 60)
  const ratePerMinute = attendees.reduce((sum, a) => sum + (Number(a.ratePerHour) || 0), 0) / 60;
  const ratePerSecond = ratePerMinute / 60;

  const totalCost = seconds * ratePerSecond;
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return {
    totalCost,
    ratePerMinute,
    seconds,
    duration: `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
    reset: () => setSeconds(0)
  };
}
