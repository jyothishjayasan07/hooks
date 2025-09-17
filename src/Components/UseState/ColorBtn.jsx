import React, { useState } from "react";
import "./color.css";

const ColorBtn = () => {
  const [color, setColor] = useState("white");
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    setTimeout(() => setCount(count + 1), 1000);
  };
  return (
    <div>
      <div style={{ background: color, height: "500px" }}></div>
      <button onClick={() => setColor("green")}>Green</button>
      <button onClick={() => setColor("red")}>Red</button>
      <button onClick={() => setColor("Blue")}>Blue</button>
      <button onClick={() => setColor("yellow")}>Yellow</button>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
};

export default ColorBtn;
