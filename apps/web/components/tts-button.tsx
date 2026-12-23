"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function ReadAloudButton({
  text,
  label = "Đọc to Tiếng Việt",
  variant = "lavender",
}: {
  text: string;
  label?: string;
  variant?: "lavender" | "white";
}) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!supported) {
    return null;
  }

  const toggleSpeak = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "vi-VN";
    utterance.rate = 0.9;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const styleClass =
    variant === "white"
      ? "bg-white text-eucharist-amber-text hover:bg-white/80 shadow-2xs"
      : "bg-lavender-mist text-brand-purple hover:bg-brand-purple-soft";

  return (
    <button
      type="button"
      onClick={toggleSpeak}
      aria-pressed={speaking}
      className={`inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-xs font-bold transition ${styleClass}`}
    >
      {speaking ? (
        <>
          <VolumeX className="h-4 w-4" aria-hidden="true" />
          <span>Dừng đọc</span>
        </>
      ) : (
        <>
          <Volume2 className="h-4 w-4" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
