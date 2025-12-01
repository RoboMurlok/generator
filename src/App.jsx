import { useEffect } from "react";
import { themes } from "./themes/themes";
import "./App.css";
import Hero_1 from "./components/Heros/Hero_1/Hero_1";
import Hero_2 from "./components/Heros/Hero_2/Hero_2";
import Hero_3 from "./components/Heros/Hero_3/Hero_3";

function App() {
  useEffect(() => {
    // --- 1. Проверка существования и непустоты themes ---
    if (!Array.isArray(themes) || themes.length === 0) {
      console.warn("Themes array is missing or empty. Using fallback theme.");

      return;
    }

    // --- 2. Читаем тему из sessionStorage ---
    let themeIndex = sessionStorage.getItem("themeIndex");

    // --- 3. Если индекс отсутствует или некорректный — генерим новый ---
    if (themeIndex === null || isNaN(themeIndex)) {
      themeIndex = Math.floor(Math.random() * themes.length);
      sessionStorage.setItem("themeIndex", themeIndex);
    } else {
      themeIndex = Number(themeIndex);

      // Доп. проверка (вдруг index больше чем длина массива)
      if (themeIndex < 0 || themeIndex >= themes.length) {
        themeIndex = 0;
        sessionStorage.setItem("themeIndex", 0);
      }
    }

    const theme = themes[themeIndex];

    // --- 4. Применяем тему в :root ---
    for (let key in theme) {
      document.documentElement.style.setProperty(`--${key}`, theme[key]);
    }
  }, []);

  return (
    <div className="container">
      <Hero_1 />
      <Hero_2 />
      <Hero_3 />
    </div>
  );
}

export default App;
