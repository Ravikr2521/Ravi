"use client";

import { useEffect, useRef, useState } from "react";
import { LOVE_LETTER_CONFIG } from "@/config/loveLetterConfig";
import { MemoryGallery } from "@/components/MemoryGallery";
import { LoveNoteScratchCard } from "@/components/LoveNoteScratchCard";

export function LoveLetterPage() {
  const [noteOpen, setNoteOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const wifeName = LOVE_LETTER_CONFIG.names.wife;
  const husbandName = LOVE_LETTER_CONFIG.names.husband;
  const photos = LOVE_LETTER_CONFIG.media.featuredPhotos;
  const littleThings = [
    {
      title: "Your smile",
      copy: "The way it softens even the busiest day and makes everything feel a little brighter.",
      photo: photos[2],
    },
    {
      title: "Your beautiful heart",
      copy: "How naturally you care, notice, and make the people around you feel seen.",
      photo: photos[1],
    },
    {
      title: "Being wonderfully you",
      copy: "Your little quirks, your warmth, your strength, and all the quiet magic in between.",
      photo: photos[4],
    },
  ];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => setMusicOn(true))
      .catch(() => setMusicOn(false));
    const startAfterGesture = () => {
      if (!audio.paused) return;
      audio
        .play()
        .then(() => setMusicOn(true))
        .catch(() => setMusicOn(false));
    };
    document.addEventListener("pointerdown", startAfterGesture, { once: true });
    return () => document.removeEventListener("pointerdown", startAfterGesture);
  }, []);

  return (
    <main className="love-page">
      <audio
        ref={audioRef}
        src={LOVE_LETTER_CONFIG.media.song}
        autoPlay
        loop
        preload="auto"
      />
      <button
        className={`love-music-toggle${musicOn ? " is-playing" : ""}`}
        type="button"
        onClick={async () => {
          const audio = audioRef.current;
          if (!audio) return;
          if (audio.paused) {
            try {
              await audio.play();
              setMusicOn(true);
            } catch {
              setMusicOn(false);
            }
          } else {
            audio.pause();
            setMusicOn(false);
          }
        }}
        aria-label={musicOn ? "Pause love song" : "Play love song"}
      >
        <span aria-hidden="true">{musicOn ? "Ⅱ" : "♫"}</span>
        {musicOn ? "Pause the music" : "Play our song"}
      </button>
      <section className="love-hero">
        <figure className="hero-snapshot">
          <img
            src={photos[0]?.src}
            alt={photos[0]?.alt ?? "A favourite photo together"}
          />
          <figcaption>my favourite person</figcaption>
        </figure>
        <div className="love-orbit" aria-hidden="true">
          ♡
        </div>
        <span className="love-kicker">To my beautiful wife</span>
        <h1>
          Happy 2nd
          <br />
          <em>Anniversary, {wifeName}</em>
        </h1>
        <p className="love-hero-copy">
          To my wife, my love, and my favourite person—every day with you is a
          gift. I love you more than words can say.
        </p>
        <a className="love-scroll" href="#letter">
          A note for you <span>↓</span>
        </a>
        <span className="floating-heart heart-one" aria-hidden="true">
          ♥
        </span>
        <span className="floating-heart heart-two" aria-hidden="true">
          ♡
        </span>
        <span className="floating-heart heart-three" aria-hidden="true">
          ♥
        </span>
      </section>

      <section className="love-letter section-pad" id="letter">
        <div className="love-letter-card reveal is-visible">
          <span className="eyebrow">A note from {husbandName}</span>
          <h2>My favourite kind of home is wherever you are.</h2>
          <p>
            {wifeName}, loving you has made the ordinary parts of life feel
            precious. You bring a calm, bright kind of happiness into my days,
            and I’m grateful for you in more ways than I can fit into a page.
          </p>
          <p>
            I love the way you laugh, the way you care, and the way your
            presence makes a room feel warmer. I love our small moments just as
            much as the big ones. More than anything, I hope you know that you
            are appreciated, cherished, and loved exactly as you are.
          </p>
          <p className="love-signoff">
            Always, {husbandName} <span>♡</span>
          </p>
        </div>
      </section>

      <section className="little-things section-pad">
        <div className="section-shell">
          <header className="section-heading reveal is-visible">
            <span className="eyebrow">The little things that are so you</span>
            <h2>And a thousand things more</h2>
            <span className="ornament" aria-hidden="true">
              <i />
            </span>
          </header>
          <div className="love-cards">
            {littleThings.map(({ title, copy, photo }, index) => (
              <article
                className="love-card reveal is-visible"
                key={title}
                style={
                  { "--card-delay": `${index * 120}ms` } as React.CSSProperties
                }
              >
                {photo && (
                  <img
                    className="love-card-photo"
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                  />
                )}
                <span className="love-card-heart" aria-hidden="true">
                  ♡
                </span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="love-quote">
        <span aria-hidden="true">“</span>
        <p>
          Somehow, life feels more like itself when I’m sharing it with you.
        </p>
        <small>— something my heart knows</small>
      </section>

      <LoveNoteScratchCard />

      <section className="memory-strip section-pad">
        <div className="section-shell">
          <header className="section-heading reveal is-visible">
            <span className="eyebrow">Little snapshots, big feelings</span>
            <h2>My favourite view is us</h2>
          </header>
          <div className="memory-grid">
            {photos.map((photo, index) => (
              <figure
                className={`memory-photo memory-photo-${index + 1}`}
                key={photo.src}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>
                  {[
                    "A moment I want to keep",
                    "You make everything brighter",
                    "Us, just as we are",
                    "My happy place",
                    "A little piece of forever",
                  ][index] ?? "One of my favourite memories"}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <MemoryGallery />

      <div className="little-one-card reveal is-visible">
        <figure className="tingi-photo-placeholder" aria-label="Photo of Tingi">
          <img src="/images/memories/img-9.jpeg" alt="Tingi" />
          <span aria-hidden="true">♡</span>
          <figcaption>Tingi’s photo</figcaption>
        </figure>

        <span className="little-one-star" aria-hidden="true">
          ✦
        </span>
        <span className="eyebrow">For my two favourite people</span>
        <h2>My little family</h2>

        <p>
          On {LOVE_LETTER_CONFIG.names.sonBirthDate}, our little{" "}
          {LOVE_LETTER_CONFIG.names.sonNickname} came into our lives and made
          our family feel even more complete. Seeing you two together is one of
          my favourite things.
        </p>

        <p className="little-one-signoff">
          {wifeName} and {LOVE_LETTER_CONFIG.names.sonNickname}, I love you both
          so much. <span>♡</span>
        </p>
      </div>

      <section className="secret-note section-pad">
        <div className="secret-note-inner reveal is-visible">
          <span className="eyebrow">Whenever you need a little smile</span>
          <h2>A tiny note, tucked away for you</h2>
          <button
            className="love-note-button"
            type="button"
            onClick={() => setNoteOpen((open) => !open)}
            aria-expanded={noteOpen}
          >
            {noteOpen ? "Keep this close ♡" : "Open your little note ♡"}
          </button>
          {noteOpen && (
            <p className="revealed-note">
              You make my world gentler, brighter, and so much more beautiful.
              I’m really, really lucky to love you.
            </p>
          )}
        </div>
      </section>

      <footer className="love-footer">
        <span aria-hidden="true">♡</span>
        <p>You are loved. You are treasured. You are my favourite.</p>
        <small>
          {husbandName} &amp; {wifeName} · always
        </small>
      </footer>
    </main>
  );
}
