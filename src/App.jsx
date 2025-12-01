import { useEffect, useState } from "react";
import { themes } from "./themes/themes";
import "./App.css";
import Hero_1 from "./components/Heros/Hero_1/Hero_1";
import Hero_2 from "./components/Heros/Hero_2/Hero_2";
import Hero_3 from "./components/Heros/Hero_3/Hero_3";
function App() {
  const heros = ["Hero_1", "Hero_2", "Hero_3"];

  const [themeIndex] = useState(() => {
    let val = sessionStorage.getItem("themeIndex");

    if (val === null || isNaN(val)) {
      const random = Math.floor(Math.random() * themes.length);
      sessionStorage.setItem("themeIndex", random);
      return random;
    }

    val = Number(val);
    if (val < 0 || val >= themes.length) {
      sessionStorage.setItem("themeIndex", 0);
      return 0;
    }

    return val;
  });

  const [heroIndex] = useState(() => {
    let val = sessionStorage.getItem("heroIndex");

    if (val === null || isNaN(val)) {
      const random = Math.floor(Math.random() * heros.length);
      sessionStorage.setItem("heroIndex", random);
      return random;
    }

    val = Number(val);
    if (val < 0 || val >= heros.length) {
      sessionStorage.setItem("heroIndex", 0);
      return 0;
    }

    return val;
  });

  const heroComponents = {
    Hero_1,
    Hero_2,
    Hero_3,
  };

  useEffect(() => {
    const theme = themes[themeIndex];
    for (let key in theme) {
      document.documentElement.style.setProperty(`--${key}`, theme[key]);
    }
  }, [themeIndex]);

  const SelectedHero = heroComponents[heros[heroIndex]];

  return (
    <div className="container">
      <SelectedHero />
    </div>
  );
}

export default App;
