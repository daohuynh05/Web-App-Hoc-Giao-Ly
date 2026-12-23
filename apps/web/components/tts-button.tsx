"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Nút đọc to Tiếng Việt (Web Speech API) hỗ trợ các em Chiên Con (6-8 tuổi)
 * chưa đọc thạo chữ dài có thể nghe câu Lời Chúa, bài đọc và câu hỏi.
 */
export function ReadAloudButton({
  text,
  label = "Đọc to",
}: {
  text: string;
  label?: string;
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
    utterance.rate = 0.92;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={toggleSpeak}
      aria-pressed={speaking}
      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-950 transition hover:bg-amber-100"
    >
      {speaking ? (
        <>
          <VolumeX className="h-4 w-4 text-amber-700" aria-hidden="true" />
          <span>Dừng đọc</span>
        </>
      ) : (
        <>
          <Volume2 className="h-4 w-4 text-amber-700" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
