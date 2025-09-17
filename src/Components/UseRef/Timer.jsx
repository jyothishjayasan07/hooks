import React, { useRef, useState } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const timeRef = useRef(null);

  const startTimer = () => {
    if (!timeRef.current) {
      timeRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
  };

  const stopTimer = () => {
    clearInterval(timeRef.current);
    timeRef.current = null;
  };

  const resetTimer = () => {
    clearInterval(timeRef.current);
    timeRef.current = null;
    setSeconds(0);
  };
  return (
    <>
      <h2>Timer: {seconds} sec</h2>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </>
  );
};

export default Timer;
