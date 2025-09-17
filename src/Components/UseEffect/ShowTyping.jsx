import React, { useEffect, useState } from "react";

const ShowTyping = () => {
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    if (text.length > 0) {
      setTyping(true); 
      const timer = setTimeout(() => {
        setTyping(false); 
      }, 2000);

      return () => clearTimeout(timer); 
    }
  }, [text]);
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "16px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          width: "80%",
        }}
      />
      {typing && <p style={{ color: "gray", marginTop: "10px" }}>Typing...</p>}
    </div>
  );
};

export default ShowTyping;
