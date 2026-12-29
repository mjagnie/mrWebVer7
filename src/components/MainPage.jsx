import { useState, useEffect } from "react";
import FlagSwitcher from "./FlagSwitcher";
import HeaderBlock from "./HeaderBlock";



export default function MainPage({
  lang,
  ui,
  onOpenAbout,
  onOpenWritings,
  onOpenArticles,
  onOpenFilm,
  onOpenMusic,
  onOpenContact,
}) {

  const calculateScale = () => {
    const isPortrait = window.matchMedia(
      "(orientation: portrait)"
    ).matches;

    const referenceWidth = isPortrait ? 390 : 1536;
    const referenceHeight = isPortrait ? 844 : 742;

    return Math.min(
      window.innerWidth / referenceWidth,
      window.innerHeight / referenceHeight
    );
  };

  const [canvasScale, setCanvasScale] = useState(calculateScale);

  useEffect(() => {
    const handleResize = () => {
      setCanvasScale(calculateScale());
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div
        className="mainPageCanvas"
        style={{ "--canvas-scale": canvasScale }}
      >

        <div className="langBar">
          <FlagSwitcher lang={lang} />
        </div>

        <HeaderBlock
          menuRysavyImg={ui.menuRysavyImg}
          menuRysavyPortraitImg={ui.menuRysavyPortraitImg}
          menuWritingsImg={ui.menuWritingsImg}
          menuArticlesImg={ui.menuArticlesImg}
          menuMusicImg={ui.menuMusicImg}
          menuFilmImg={ui.menuFilmImg}
          menuContactImg={ui.menuContactImg}
          onOpenAbout={onOpenAbout}
          onOpenWritings={onOpenWritings}
          onOpenArticles={onOpenArticles}
          onOpenFilm={onOpenFilm}
          onOpenMusic={onOpenMusic}
          onOpenContact={onOpenContact}
          lang={lang}
        />
      </div>
      {/*
      <div className="desktopAbout">
        <AboutPanel
          rysavyAboutImg={rysavyAboutImg}
          lang={lang}
        />
      </div>*/}



    </>
  );
}