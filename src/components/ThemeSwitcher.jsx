import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

function Header() {
  const theme = useContext(ThemeContext);

  return <h2>{theme} Theme</h2>;
}

function Content() {
  const theme = useContext(ThemeContext);

  return <p>The current theme is {theme}.</p>;
}

function ThemeSwitcher() {
  const [theme, setTheme] = useState("Light");

  return (
    <ThemeContext.Provider value={theme}>
      <div className={`card ${theme === "Dark" ? "dark" : ""}`}>
        <Header />
        <Content />

        <button onClick={() => setTheme(theme === "Light" ? "Dark" : "Light")}>
          Switch Theme
        </button>
      </div>
    </ThemeContext.Provider>
  );
}

export default ThemeSwitcher;