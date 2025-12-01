import { useEffect } from "react";
import Hero_1 from "./components/Heros/Hero_1";
import "./App.css";

function App() {
  useEffect(() => {
    const themes = [
      {
        black: "black",
        white: "whitesmoke",
        gray: "gray",
        bg: "lavender",
        gradientHero: "linear-gradient(90deg, gold, goldenrod)"
      },
      {
        black: "#111",
        white: "#fafafa",
        gray: "#555",
        bg: "#f0f0f0",
        gradientHero: "linear-gradient(90deg, lightgray, gray)"
      },
          {
        black: "#c25050ff",
        white: "#139b42ff",
        gray: "#8a4d4dff",
        bg: "#a18787ff",
        gradientHero: "linear-gradient(90deg, lightgray, gray)"
      },    {
        black: "#401c66ff",
        white: "#406b4dff",
        gray: "#3e128bff",
        bg: "#540d31ff",
        gradientHero: "linear-gradient(90deg, lightgray, gray)"
      },
    ];

    // 1. Пытаемся прочитать тему из localStorage
    let themeIndex = sessionStorage.getItem("themeIndex");

    // 2. Если темы нет → выбираем случайную и сохраняем
    if (themeIndex === null) {
      themeIndex = Math.floor(Math.random() * themes.length);
      sessionStorage.setItem("themeIndex", themeIndex);
    } else {
      themeIndex = Number(themeIndex);
    }

    const theme = themes[themeIndex];

    // 3. Применить все переменные в :root
    for (let key in theme) {
      document.documentElement.style.setProperty(`--${key}`, theme[key]);
    }
  }, []);

  return (
    <div className="container">
      <Hero_1 />
    </div>
  );
}

export default App;


