
import React, { useEffect, useState } from "react";

const UseEffectEg = () => {
  const [input, setInput] = useState({ name: "", value: "" });

  useEffect(() => {
    console.log("Component Mounted");
  }, []);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  return (
    <div>
      <label htmlFor="name">Enter Something: </label>
      <input
        type="text"
        name="name"
        value={input.name}
        onChange={handleInput}
      />
      <p>Your name: {input.name}</p>
    </div>
  );
};

export default UseEffectEg;
