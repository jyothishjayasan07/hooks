import React from "react";
import { useContext } from "react";
import { themeContext } from "./ThemeProvider";

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useContext(themeContext);
  return (
    <>
      <div
        style={{
          background: theme === "light" ? "#fff" : "#333",
          color: theme === "light" ? "#000" : "#fff",
          padding: "20px",
        }}
      >
        <h2>Current Theme: {theme}</h2>
        <button onClick={toggleTheme}>Toggle Theme</button>
      </div>
    </>
  );
};

export default ThemeSwitcher;
