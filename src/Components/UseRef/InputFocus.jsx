import React, { useRef, useEffect } from "react";

const InputFocus = () => {
  const inputRef = useRef(null);

    useEffect(() => {
      inputRef.current.focus();
    }, []);

  const handleSubmit = () => {
    inputRef.current.focus(); 
  };

  return (
    <div>
      <input type="text" ref={inputRef} placeholder="Enter your name..." />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default InputFocus;
