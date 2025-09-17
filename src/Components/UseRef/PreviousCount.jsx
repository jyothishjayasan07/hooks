import React, { useEffect, useRef, useState } from "react";

const PreviousCount = () => {
  const [count, setCount] = useState(0);

  const prevCount = useRef(null);

  useEffect(() => {
    prevCount.current = count;
  }, [count]);

  return (
    <div>
      <h1>current count:{count}</h1>
      <h2>previous count:{prevCount.current}</h2>
      <button onClick={() => setCount(count+1)}>count</button>
    </div>
  );
};

export default PreviousCount;
