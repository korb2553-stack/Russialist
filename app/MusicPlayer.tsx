
"use client";

import { useEffect, useRef, useState } from "react";

type MusicConfig = {
  enabled?: boolean;
  title?: string;
  mp3Url?: string;
  youtubeUrl?: string;
  volume?: number;
  autoplay?: boolean;
};

type MusicPlayerProps = {
  music?: MusicConfig;
  gradient: string;
  primaryColor: string;
  cardBg: string;
  cardBorderColor: string;
  textColor: string;
  mutedColor: string;
};

export default function MusicPlayer({
  music,
  gradient,
  primaryColor,
  cardBg,
  cardBorderColor,
  textColor,
  mutedColor,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [minimized, setMinimized] = useState(false);

  const mp3Src =
    music?.mp3Url?.trim() ||
    (music?.youtubeUrl &&
    /\.(mp3|wav|ogg|m4a)(\?.*)?$/i.test(
      music.youtubeUrl.trim()
    )
      ? music.youtubeUrl.trim()
      : "");

  const targetVolume = Math.min(
    1,
    Math.max(0, (music?.volume ?? 75) / 100)
  );

  // Update volume and mute state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = targetVolume;
    audio.muted = muted;
  }, [targetVolume, muted]);

  // Handle audio source and autoplay
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !music?.enabled || !mp3Src) {
      setPlaying(false);
      return;
    }

    userPausedRef.current = false;
    setPlaying(false);

    audio.load();

    const tryPlay = () => {
      if (userPausedRef.current) return;

      audio.play()
        .then(() => {
          setPlaying(true);
          setNeedsGesture(false);
        })
        .catch(() => {
          setPlaying(false);
          setNeedsGesture(true);
        });
    };

    tryPlay();

    const unlockOnInteract = () => {
      if (userPausedRef.current || !audio.paused) return;

      audio.play()
        .then(() => {
          setPlaying(true);
          setNeedsGesture(false);
        })
        .catch(() => {
          setNeedsGesture(true);
        });
    };

    window.addEventListener(
      "pointerdown",
      unlockOnInteract,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "pointerdown",
        unlockOnInteract
      );

      audio.pause();
    };
  }, [music?.enabled, mp3Src]);

  if (!music?.enabled) return null;

  // YouTube fallback
  if (!mp3Src && music?.youtubeUrl) {
    return (
      <div className="musicbar">
        <a
          href={music.youtubeUrl}
          target="_blank"
          rel="noreferrer"
        >
          ♫ {music.title || "RUSSIA MUSIC"}
          {" · เปิดเพลงบน YouTube ↗"}
        </a>
      </div>
    );
  }

  if (!mp3Src) return null;

  // Toggle mute
  function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;

    const nextMuted = !muted;

    audio.muted = nextMuted;
    setMuted(nextMuted);
  }

  // Toggle play and pause
  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;

      audio.play()
        .then(() => {
          setPlaying(true);
          setNeedsGesture(false);
        })
        .catch(() => {
          setPlaying(false);
          setNeedsGesture(true);
        });
    } else {
      userPausedRef.current = true;

      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={mp3Src}
        loop
        preload="auto"
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          // loop handles replay automatically
          setPlaying(false);
        }}
        onError={() => {
          setPlaying(false);
          setNeedsGesture(true);
        }}
      />

      {minimized ? (
        <div
          style={{
            position: "fixed",
            right: 16,
            bottom: 16,
            zIndex: 60,
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: cardBg,
            border: `1px solid ${cardBorderColor}`,
            borderRadius: 999,
            padding: "8px 12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.55)",
            backdropFilter: "blur(12px)",
          }}
        >
          <button
            type="button"
            onClick={togglePlay}
            title={playing ? "หยุดเพลง" : "เล่นเพลง"}
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              border: "none",
              background: gradient,
              color: "#fff",
              cursor: "pointer",
            }}
          >
            {playing ? "❚❚" : "▶"}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            title={muted ? "เปิดเสียงเพลง" : "ปิดเสียงเพลง"}
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              border: "none",
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            {muted ? "🔇" : "🔊"}
          </button>

          <button
            type="button"
            onClick={() => setMinimized(false)}
            style={{
              background: "transparent",
              border: "none",
              color: textColor,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              padding: "0 4px",
            }}
          >
            ♫ {music.title || "MUSIC"}
          </button>
        </div>
      ) : (
        <div
          style={{
            position: "fixed",
            right: 16,
            bottom: 16,
            left: 16,
            maxWidth: 370,
            marginLeft: "auto",
            zIndex: 60,
            background: cardBg,
            border: `1px solid ${cardBorderColor}`,
            borderRadius: 18,
            padding: "12px 14px",
            boxShadow: "0 14px 38px rgba(0,0,0,0.65)",
            backdropFilter: "blur(14px)",
            color: textColor,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <button
              type="button"
              onClick={togglePlay}
              title={playing ? "หยุดชั่วคราว" : "เล่นเพลง"}
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                border: "none",
                background: gradient,
                color: "#fff",
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                flexShrink: 0,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 14px ${primaryColor}55`,
              }}
            >
              {playing ? "❚❚" : "▶"}
            </button>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                ♫ {music.title || "RUSSIA MUSIC"}
              </div>

              <div
                style={{
                  fontSize: 11,
                  color: needsGesture
                    ? primaryColor
                    : mutedColor,
                  marginTop: 2,
                }}
              >
                {muted
                  ? "ปิดเสียงเพลงอยู่"
                  : playing
                  ? "กำลังเล่นเพลง"
                  : needsGesture
                  ? "แตะ ▶ เพื่อเริ่มเล่นเพลง"
                  : "พร้อมเล่นเพลง"}
              </div>
            </div>

            <button
              type="button"
              onClick={toggleMute}
              style={{
                border: `1px solid ${cardBorderColor}`,
                background: muted
                  ? "rgba(239,68,68,0.2)"
                  : "rgba(255,255,255,0.08)",
                color: textColor,
                borderRadius: 999,
                padding: "6px 11px",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {muted ? "🔇 เปิดเสียง" : "🔊 ปิดเสียง"}
            </button>

            <button
              type="button"
              onClick={() => setMinimized(true)}
              title="ย่อหน้าต่างเพลง"
              style={{
                border: "none",
                background: "transparent",
                color: mutedColor,
                fontSize: 15,
                cursor: "pointer",
                padding: "4px 6px",
                flexShrink: 0,
              }}
            >
              —
            </button>
          </div>
        </div>
      )}
    </>
  );
}
