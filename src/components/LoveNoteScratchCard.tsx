"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPetalShower } from "@/lib/petalShower";
import { LOVE_LETTER_CONFIG } from "@/config/loveLetterConfig";

export function LoveNoteScratchCard() {
  const { husband, wife } = LOVE_LETTER_CONFIG.names;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const revealedRef = useRef(false);
  const cleanupPetalRef = useRef<(() => void) | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const prepareCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (revealedRef.current || !canvas || !canvas.isConnected) return;

    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const width = rect.width;
    const height = rect.height;
    const scratchColors = {
      base: "#fff8fa",
      highlight: "#f3dce7",
      shade: "#c77b98",
      foil: "#e8b7c8",
    };

    const gradient = context.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, scratchColors.base);
    gradient.addColorStop(0.45, scratchColors.highlight);
    gradient.addColorStop(0.72, scratchColors.highlight);
    gradient.addColorStop(1, scratchColors.shade);

    context.globalCompositeOperation = "source-over";
    context.globalAlpha = 1;
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    const shimmer = context.createLinearGradient(0, 0, width, height);
    shimmer.addColorStop(0, "rgba(255,255,255,0)");
    shimmer.addColorStop(0.35, "rgba(228,218,205,0.08)");
    shimmer.addColorStop(0.5, "rgba(255,255,255,0.13)");
    shimmer.addColorStop(0.65, "rgba(216,199,181,0.07)");
    shimmer.addColorStop(1, "rgba(255,255,255,0)");

    context.fillStyle = shimmer;
    context.fillRect(0, 0, width, height);

    const glitterCount = Math.min(1100, Math.round((width * height) / 120));
    for (let i = 0; i < glitterCount; i += 1) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = 0.25 + Math.random() * 1.15;
      const brightness = 0.15 + Math.random() * 0.55;

      context.globalAlpha = brightness;
      context.fillStyle =
        Math.random() > 0.18 ? scratchColors.foil : scratchColors.base;
      context.beginPath();
      context.arc(x, y, size, 0, Math.PI * 2);
      context.fill();
    }

    const sparkleCount = Math.max(20, Math.round(width / 12));
    for (let i = 0; i < sparkleCount; i += 1) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = 1 + Math.random() * 2.1;

      context.globalAlpha = 0.3 + Math.random() * 0.5;
      context.strokeStyle =
        Math.random() > 0.25 ? scratchColors.foil : scratchColors.base;
      context.lineWidth = 0.55;

      context.beginPath();
      context.moveTo(x - size, y);
      context.lineTo(x + size, y);
      context.moveTo(x, y - size);
      context.lineTo(x, y + size);
      context.stroke();
    }

    for (let i = 0; i < 350; i += 1) {
      const x = Math.random() * width;
      const y = Math.random() * height;

      context.globalAlpha = 0.06 + Math.random() * 0.1;
      context.fillStyle = scratchColors.base;
      context.fillRect(
        x,
        y,
        Math.random() * 0.7 + 0.15,
        Math.random() * 0.7 + 0.15,
      );
    }

    context.globalAlpha = 1;
    context.globalCompositeOperation = "destination-out";
    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = 42;
  }, []);

  useEffect(() => {
    prepareCanvas();
    window.addEventListener("resize", prepareCanvas);
    return () => {
      window.removeEventListener("resize", prepareCanvas);
      cleanupPetalRef.current?.();
    };
  }, [prepareCanvas]);

  const finishReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    drawingRef.current = false;
    setRevealed(true);
    cleanupPetalRef.current = createPetalShower();
  }, []);

  const getPointerPosition = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const getScratchCompletion = (
    context: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
  ) => {
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentSamples = 0;
    let totalSamples = 0;

    for (let alphaIndex = 3; alphaIndex < pixels.length; alphaIndex += 64) {
      totalSamples += 1;
      if (pixels[alphaIndex] < 30) transparentSamples += 1;
    }

    return transparentSamples / totalSamples;
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (revealedRef.current || !canvas) return;

    setHasInteracted(true);
    drawingRef.current = true;
    canvas.setPointerCapture(event.pointerId);

    const position = getPointerPosition(event);
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    context.beginPath();
    context.moveTo(position.x, position.y);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!drawingRef.current || revealedRef.current || !canvas) return;

    const position = getPointerPosition(event);
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    context.lineTo(position.x, position.y);
    context.stroke();

    if (getScratchCompletion(context, canvas) > 0.42) {
      finishReveal();
    }
  };

  const stopDrawing = () => {
    drawingRef.current = false;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLCanvasElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      finishReveal();
    }
  };

  return (
    <section id="hidden-note" className="scratch-section section-pad">
      <div className="section-shell">
        <header className="section-heading reveal">
          <span className="eyebrow">Ek chhoti si baat, sirf tumhare liye</span>
          <h2 id="scratchHeading">
            {revealed ? "Dil se, tumhare liye" : "Scratch karo na"}
          </h2>
          <span className="ornament" aria-hidden="true">
            <i />
          </span>
        </header>

        <div className="scratch-frame-shell reveal">
          <div
            id="scratchCard"
            className={`scratch-wrap${revealed ? " is-revealed is-visible" : ""}`}
          >
            <div className="date-reveal" aria-live="polite">
              <img
                className="scratch-photo"
                src="/images/memories/scratch.jpg"
                alt="A favourite photo of Ravi and Jyoti"
              />
              <div className="scratch-message">
                <span className="date-kicker">Meri {wife} ke liye</span>
                <strong className="date-main">Tum ho toh</strong>
                <div className="date-day">
                  <span>sab kuch thoda aur khoobsurat hai.</span>
                </div>
              </div>
            </div>

            {!revealed && (
              <>
                <canvas
                  ref={canvasRef}
                  id="scratchCanvas"
                  className="scratch-canvas"
                  role="button"
                  tabIndex={0}
                  aria-label={`Scratch to reveal a loving note from ${husband}. Press Enter to reveal.`}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={stopDrawing}
                  onPointerCancel={stopDrawing}
                  onKeyDown={handleKeyDown}
                />

                <div
                  className={`scratch-hint${hasInteracted ? " is-hidden" : ""}`}
                  aria-hidden="true"
                >
                  <svg
                    className="scratch-hint-trail"
                    viewBox="0 0 120 44"
                    fill="none"
                  >
                    <path
                      d="M14 28C28 10 42 36 58 18C74 4 88 34 106 16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray="4 6"
                    />
                  </svg>

                  <div className="scratch-hand-rig">
                    <span className="scratch-hand-ripple" />
                    <svg
                      className="scratch-hand-icon"
                      viewBox="0 0 36 36"
                      fill="none"
                    >
                      <path
                        d="M14.5 6.5C14.5 5.12 15.62 4 17 4C18.38 4 19.5 5.12 19.5 6.5V15.2C20.2 14.6 21.1 14.3 22 14.5C23.1 14.7 23.9 15.5 24.2 16.5C24.9 16 25.8 15.8 26.7 16.1C27.8 16.5 28.5 17.5 28.5 18.7V23.2C28.5 28.1 24.7 32 19.8 32H17.4C14.3 32 11.4 30.4 9.8 27.7L6.9 22.8C6.2 21.6 6.6 20.1 7.7 19.3C8.8 18.6 10.3 18.9 11.1 20L14.5 24.4V6.5Z"
                        fill="#FAF6EF"
                        stroke="#5D4C3E"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <span className="scratch-hint-label">Scratch here</span>
                </div>
              </>
            )}
          </div>
        </div>

        <p id="scratchNote" className="scratch-note reveal">
          {revealed
            ? `Har din tumse thoda aur pyaar ho jaata hai. — ${husband}`
            : "Ungli ya cursor se scratch karo… ek pyaari si baat chhupi hai."}
        </p>
      </div>
    </section>
  );
}
