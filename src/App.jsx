import { useEffect, useState } from "react";
import { themes } from "./themes/themes";
import "./App.css";
import Header_1 from "./components/Headers/Header_1/Header_1";
import Header_2 from "./components/Headers/Header_2/Header_2";
import Header_3 from "./components/Headers/Header_3/Header_3";
import Hero_1 from "./components/Heros/Hero_1/Hero_1";
import Hero_2 from "./components/Heros/Hero_2/Hero_2";
import Hero_3 from "./components/Heros/Hero_3/Hero_3";
import Banner_1 from "./components/Banners/Banner_1/Banner_1";
import Banner_2 from "./components/Banners/Banner_2/Banner_2";
import Content_1 from "./components/Contents/Content_1/Content_1";
import Content_2 from "./components/Contents/Content_2/Content_2";
import Content_3 from "./components/Contents/Content_3/Content_3";
function App() {
  const headers = ["Header_1", "Header_2", "Header_3"];
  const heros = ["Hero_1", "Hero_2", "Hero_3"];
  const banners = ["Banner_1", "Banner_2"];
  const contents = ["Content_1", "Content_2", "Content_3"];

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

  const [headerIndex] = useState(() => {
    let val = sessionStorage.getItem("headerIndex");

    if (val === null || isNaN(val)) {
      const random = Math.floor(Math.random() * headers.length);
      sessionStorage.setItem("headerIndex", random);
      return random;
    }

    val = Number(val);
    if (val < 0 || val >= heros.length) {
      sessionStorage.setItem("headerIndex", 0);
      return 0;
    }

    return val;
  });

  const headersComponents = {
    Header_1,
    Header_2,
    Header_3,
  };

  const SelectedHeader = headersComponents[headers[headerIndex]];

  const [bannerIndex] = useState(() => {
    let val = sessionStorage.getItem("bannerIndex");

    if (val === null || isNaN(val)) {
      const random = Math.floor(Math.random() * banners.length);
      sessionStorage.setItem("bannerIndex", random);
      return random;
    }

    val = Number(val);
    if (val < 0 || val >= banners.length) {
      sessionStorage.setItem("bannerIndex", 0);
      return 0;
    }

    return val;
  });

  const bannerComponents = {
    Banner_1,
    Banner_2,
  };

  const SelectedBanner = bannerComponents[banners[bannerIndex]];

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

  const SelectedHero = heroComponents[heros[heroIndex]];

   const [contentIndex] = useState(() => {
    let val = sessionStorage.getItem("contentIndex");

    if (val === null || isNaN(val)) {
      const random = Math.floor(Math.random() * contents.length);
      sessionStorage.setItem("contentIndex", random);
      return random;
    }

    val = Number(val);
    if (val < 0 || val >= contents.length) {
      sessionStorage.setItem("contentIndex", 0);
      return 0;
    }

    return val;
  });

  const contentComponents = {
   Content_1,
   Content_2,
   Content_3,
  };

  const SelectedContent = contentComponents[contents[contentIndex]];

  useEffect(() => {
    const theme = themes[themeIndex];
    for (let key in theme) {
      document.documentElement.style.setProperty(`--${key}`, theme[key]);
    }
  }, [themeIndex]);

  return (
    <div className="container">
      <SelectedHeader />
      <SelectedHero />
      <SelectedBanner />
      <SelectedContent />
    </div>
  );
}

export default App;
