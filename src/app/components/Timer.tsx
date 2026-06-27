"use client";

import { useEffect, useState } from "react";

const formatTimerNumber = (number: number) =>
  number.toString().padStart(2, "0");

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [hours, setHours] = useState(0);

  const [isRunning, setIsRunning] = useState(false);

  const isPaused = !isRunning && (seconds > 0 || minutes > 0 || hours > 0);

  const handleReset = () => {
    setSeconds(0);
    setMinutes(0);
    setHours(0);
    setIsRunning(false);
  };

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
      if (seconds === 59) {
        setMinutes((prevMinutes) => prevMinutes + 1);
        setSeconds(0);
      }
      if (minutes === 59) {
        setHours((prevHours) => prevHours + 1);
        setMinutes(0);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, seconds, minutes, hours]);

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-5xl font-semibold text-emerald-500">
        Electron + Next.js Timer
      </h1>

      <div>
        {[hours, minutes, seconds].map((number, i) => (
          <span key={i} className="text-4xl font-semibold">
            {formatTimerNumber(number)}
            {i !== 2 && ":"}
          </span>
        ))}
      </div>

      <div className="flex gap-4">
        <button
          className="rounded bg-emerald-500 px-4 py-2 text-white hover:bg-emerald-600"
          onClick={() => setIsRunning(!isRunning)}
        >
          {isRunning ? "Pause" : isPaused ? "Resume" : "Start"}
        </button>
        {(isRunning || isPaused) && (
          <button
            className="rounded bg-rose-500 px-4 py-2 text-white hover:bg-rose-600"
            onClick={handleReset}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
