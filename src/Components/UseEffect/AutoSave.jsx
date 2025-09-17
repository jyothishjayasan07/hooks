import { useState, useEffect } from "react";

function AutoSave() {
  const [text, setText] = useState(localStorage.getItem("userText") || "");

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem("userText", text);
      console.log("Saved:", text);
    }, 1000);

    return () => clearTimeout(timer); 
  }, [text]); 

  return (
    <div>
      <h2>Auto-Save Input</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing..."
      />
      <p>Saved text: {text}</p>
    </div>
  );
}

export default AutoSave;
    