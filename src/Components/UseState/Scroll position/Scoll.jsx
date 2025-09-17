import React, { useEffect, useState } from "react";

const Scroll = () => {
  const [scrollY, setScrollY] = useState(window.scrollY);
  const [color, setColor] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setColor(window.scrollY > 400 ? "white" : "red");
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      style={{ height: "1000px", width: "100vw", backgroundColor: color }}
    ></div>
  );
};

export default Scroll;
