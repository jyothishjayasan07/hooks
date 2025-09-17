import React, { useEffect, useState } from "react";

const SimpleTimer = () => {
  const [time, setTime] = useState(0);
  const [start, setStart] = useState(false);

  useEffect(() => {
    let interval;

    if (start) {
      console.log("Timer started");
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      console.log("Timer stopped");
      clearInterval(interval);
    };
  }, [start]); 

  return (
    <>
      <h1>Time: {time}s</h1>
      <button onClick={() => setStart(true)}>Start</button>
      <button onClick={() => setStart(false)}>Stop</button>
      <button onClick={() => setTime(0)}>Reset</button>
    </>
  );
};

export default SimpleTimer;
