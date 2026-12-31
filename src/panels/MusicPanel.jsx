import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import AlbumsView from "./AlbumsView";
import GalleryView from "./GalleryView";
import VideoclipsView from "./VideoclipsView";

import bouchaciSroubyLogoImg from "../assets/music/bouchaci-srouby-name1.png";
import explodingScrewImg from "../assets/music/exploding-screw.png";

import bandzoneImg from "../assets/music/logo/bandzone-logo.png";
import fbImg from "../assets/music/logo/fb-logo.png";
import spotifyImg from "../assets/music/logo/spotify-logo.png";
import vimeoImg from "../assets/music/logo/vimeo-logo.png";

import articlePageImg from "../assets/music/bs-a2.jpg";

import bouchaciSroubyTextyPdf from "../assets/music/bouchaci-srouby-texty.pdf";

function ExplodingScrews() {
  const [screws] = useState(() => {
    const random = (min, max) =>
      Math.random() * (max - min) + min;

    const zones = [
      { x: [3, 18], y: [5, 25] },
      { x: [3, 18], y: [35, 60] },
      { x: [3, 18], y: [70, 95] },
      { x: [82, 97], y: [5, 40] },
      { x: [82, 97], y: [55, 95] },
    ];

    return zones.map((zone, index) => ({
      id: index,
      left: random(...zone.x),
      top: random(...zone.y),
      size: random(100, 300),
      rotation: random(0, 360),
      opacity: random(0.65, 1),
    }));
  });

  return (
    <div className="musicScrewDecorations" aria-hidden="true">
      {screws.map((screw) => (
        <img
          key={screw.id}
          src={explodingScrewImg}
          alt=""
          className="musicExplodingScrew"
          style={{
            left: `${screw.left}%`,
            top: `${screw.top}%`,
            width: `${screw.size}px`,
            transform: `translate(-50%, -50%) rotate(${screw.rotation}deg)`,
            opacity: screw.opacity,
          }}
        />
      ))}
    </div>
  );
}



export default function MusicPanel() {
  const [musicView, setMusicView] = useState("main");

  const nav = useNavigate();
  const loc = useLocation();

  const lang = loc.pathname.split("/")[1] || "en";

  const isAlbums =
    loc.pathname === `/${lang}/music/albums`;

  const isVideoclips =
    loc.pathname === `/${lang}/music/videoclips`;

  const isGallery =
    loc.pathname === `/${lang}/music/gallery`;

  function returnToMain() {
    setMusicView("main");
  }

  // --------------------------------------------------
  // SUBVIEWS
  // --------------------------------------------------

  if (isAlbums) {
    return <AlbumsView />;
  }

  if (isVideoclips) {
    return <VideoclipsView />;
  }

  if (isGallery) {
    return <GalleryView />;
  }

  if (musicView === "texts") {
    return <TextsView onBack={returnToMain} />;
  }


  // --------------------------------------------------
  // MAIN MUSIC PANEL
  // --------------------------------------------------

  return (
    <div className="musicPanel">

      <ExplodingScrews />

      {/* BAND NAME — across both columns */}
      <div className="musicBandLogo">
        <img
          src={bouchaciSroubyLogoImg}
          alt="Bouchací Šrouby"
        />
      </div>


      <div className="musicTwoColumns">

        {/* =================================================
            LEFT COLUMN
            ================================================= */}

        <div className="musicInfoColumn">

          <div className="musicIntro">
            Enfant terrible toho nejšpinavějšího,
            co lze v Česku slyšet. Zneklidňující hudbu
            se základem v experimentální alternativě či
            underground utváří prapodivné nástroje jako
            basbalalajka, kosa, basběžka či rádio. Šrouby
            křesají o hrany stereotypů, zažitých frází,
            odposlechnutých kusů rozhovorů a bezmyšlenkovitě
            reprodukovaných klišé. Sdělení mrazivá jako
            ostří kosy, trefná jako pár facek a
            povědomější než dobře míněné babiččino
            mentorování z prošlého milenia.
            Ojedinělý posluchačský zážitek zaručen.
            Znepřátelí si i vás? Das ganze tschechische
            Volk ist eine Simulantenbande!
          </div>


          {/* SOCIAL MEDIA */}
          <div className="musicSocials musicSocialsDesktop">

            <a
              href="https://www.facebook.com/BouchaciSrouby/?locale=cs_CZ"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={fbImg}
                alt="Facebook" />
            </a>

            <a
              href="https://open.spotify.com/artist/2Bh05zP7mw0I6y2PqffePi"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={spotifyImg} alt="Spotify" />
            </a>

            <a
              href="https://bandzone.cz/bouchacisrouby"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={bandzoneImg}
                className="musicSocialBandzone"
                alt="Bandzone"
              />
            </a>

            <a
              href="YOUR_VIMEO_LINK"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={vimeoImg}
                className="musicSocialVimeo"
                alt="Vimeo"
              />
            </a>

          </div>
        </div>


        {/* =================================================
            RIGHT COLUMN
            ================================================= */}

        <div className="musicLinksColumn">

          <button
            className="musicTextLink"
            type="button"
            onClick={() =>
              nav(`/${lang}/music/albums`)}
          >
            ALBA
          </button>

          <a
            className="musicTextLink"
            href={bouchaciSroubyTextyPdf}
            target="_blank"
            rel="noopener noreferrer"
          >
            TEXTY
          </a>

          <button
            className="musicTextLink"
            type="button"
            onClick={() =>
              nav(`/${lang}/music/videoclips`)}
          >
            VIDEOKLIPY
          </button>

          <a
            className="musicTextLink"
            href={articlePageImg}
            target="_blank"
            rel="noopener noreferrer"
          >
            NAPSALI O NÁS
          </a>

          <button
            className="musicTextLink"
            type="button"
            onClick={() =>
              nav(`/${lang}/music/gallery`)}
          >
            FOTOGALERIE
          </button>

        </div>

        <div className="musicSocials musicSocialsMobile">

          <a
            href="https://www.facebook.com/BouchaciSrouby/?locale=cs_CZ"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={fbImg} alt="Facebook" />
          </a>

          <a
            href="https://open.spotify.com/artist/2Bh05zP7mw0I6y2PqffePi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={spotifyImg} alt="Spotify" />
          </a>

          <a
            href="https://bandzone.cz/bouchacisrouby"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={bandzoneImg}
              className="musicSocialBandzone"
              alt="Bandzone"
            />
          </a>

          <a
            href="YOUR_VIMEO_LINK"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={vimeoImg}
              className="musicSocialVimeo"
              alt="Vimeo"
            />
          </a>

        </div>

      </div>
    </div>
  );
}