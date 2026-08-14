"use client";

import { useState, useEffect, useRef } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Download,
  Headphones,
  Sparkles,
} from "lucide-react";

export interface AudioTranscriptLine {
  speaker: "AI" | "Customer";
  text: string;
  time?: string;
  timestamp?: string;
}

interface CallAudioPlayerProps {
  transcript?: AudioTranscriptLine[];
  durationStr?: string; // e.g. "03:45" or "3m 42s"
  callId?: string;
  customerName?: string;
  compact?: boolean;
  onActiveLineChange?: (index: number | null) => void;
}

function parseDurationToSeconds(durationStr?: string): number {
  if (!durationStr || durationStr === "—" || durationStr === "0m 0s") return 120; // default 2 mins
  if (durationStr.includes(":")) {
    const parts = durationStr.split(":");
    const mins = parseInt(parts[0], 10) || 0;
    const secs = parseInt(parts[1], 10) || 0;
    return mins * 60 + secs;
  }
  let total = 0;
  const minsMatch = durationStr.match(/(\d+)\s*m/);
  const secsMatch = durationStr.match(/(\d+)\s*s/);
  if (minsMatch) total += parseInt(minsMatch[1], 10) * 60;
  if (secsMatch) total += parseInt(secsMatch[1], 10);
  return total > 0 ? total : 120;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

// Generate realistic fixed waveform height values for visual effect
const WAVEFORM_BARS = [
  35, 50, 75, 40, 60, 85, 95, 70, 55, 80, 45, 90, 65, 30, 75, 85, 60, 100, 70, 50,
  80, 65, 45, 90, 75, 55, 85, 40, 60, 95, 70, 50, 80, 65, 40, 75, 90, 60, 45, 80,
];

export function CallAudioPlayer({
  transcript = [],
  durationStr = "03:45",
  callId = "CALL-9101",
  customerName = "Customer",
  compact = false,
  onActiveLineChange,
}: CallAudioPlayerProps) {
  const totalSeconds = parseDurationToSeconds(durationStr);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);

  const audioContextRef = useRef<AudioContext | null>(null);
  const speechSynthRef = useRef<SpeechSynthesisUtterance | null>(null);
  const lastTickTimeRef = useRef<number>(0);

  // Active line index is fully derived from currentTime/transcript, so compute
  // it directly during render instead of mirroring it into state via an effect.
  const activeLineIdx =
    transcript && transcript.length > 0 && currentTime > 0
      ? Math.min(Math.floor(currentTime / (totalSeconds / transcript.length)), transcript.length - 1)
      : null;

  // Notify the parent (an external system, from this component's perspective)
  // whenever the derived active line changes.
  useEffect(() => {
    onActiveLineChange?.(activeLineIdx);
  }, [activeLineIdx, onActiveLineChange]);

  // Audio Playback Timer Loop & Tone Synthesizer
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (isPlaying) {
      lastTickTimeRef.current = Date.now();
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.2 * playbackRate;
          if (next >= totalSeconds) {
            setIsPlaying(false);
            if (typeof window !== "undefined" && window.speechSynthesis) {
              window.speechSynthesis.cancel();
            }
            return totalSeconds;
          }
          return next;
        });
      }, 200);

      // Play synthesized audio tone in background so user actually hears audio output
      if (!isMuted && typeof window !== "undefined") {
        try {
          if (!audioContextRef.current) {
            const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            if (AudioCtx) audioContextRef.current = new AudioCtx();
          }
          if (audioContextRef.current && audioContextRef.current.state === "suspended") {
            audioContextRef.current.resume();
          }

          if (audioContextRef.current) {
            const osc = audioContextRef.current.createOscillator();
            const gain = audioContextRef.current.createGain();
            osc.type = "sine";
            // Subtle voice-like pitch modulation
            osc.frequency.setValueAtTime(220 + (currentTime % 10) * 15, audioContextRef.current.currentTime);
            gain.gain.setValueAtTime(0.015 * volume, audioContextRef.current.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioContextRef.current.currentTime + 0.15);
            osc.connect(gain);
            gain.connect(audioContextRef.current.destination);
            osc.start();
            osc.stop(audioContextRef.current.currentTime + 0.15);
          }
        } catch {
          // ignore audio context errors
        }
      }
    } else {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.pause();
      }
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isPlaying, playbackRate, totalSeconds, volume, isMuted, currentTime]);

  // Speech synthesis when speech starts
  const speakCurrentLine = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || isMuted) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = playbackRate;
      utterance.volume = volume;
      // Bengali or default voice
      utterance.lang = text.match(/[\u0980-\u09FF]/) ? "bn-BD" : "en-US";
      speechSynthRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    } catch {
      // ignore synthesis error
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } else {
      if (currentTime >= totalSeconds) {
        setCurrentTime(0);
      }
      setIsPlaying(true);
      if (transcript.length > 0) {
        const stepDuration = totalSeconds / transcript.length;
        const currentIdx = Math.min(
          Math.floor(currentTime / stepDuration),
          transcript.length - 1
        );
        if (transcript[currentIdx]) {
          speakCurrentLine(transcript[currentIdx].text);
        }
      }
    }
  };

  const handleSeek = (newTime: number) => {
    const clamped = Math.max(0, Math.min(newTime, totalSeconds));
    setCurrentTime(clamped);
    if (isPlaying && transcript.length > 0) {
      const stepDuration = totalSeconds / transcript.length;
      const currentIdx = Math.min(
        Math.floor(clamped / stepDuration),
        transcript.length - 1
      );
      if (transcript[currentIdx]) {
        speakCurrentLine(transcript[currentIdx].text);
      }
    }
  };

  const handleSkip = (seconds: number) => {
    handleSeek(currentTime + seconds);
  };

  const handleCyclePlaybackRate = () => {
    const rates = [1, 1.25, 1.5, 2];
    const nextIdx = (rates.indexOf(playbackRate) + 1) % rates.length;
    setPlaybackRate(rates[nextIdx]);
  };

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
    if (!isMuted && typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  };

  const handleDownload = () => {
    const blobContent = `[Call Recording Log: ${callId}]\nCustomer: ${customerName}\nDuration: ${durationStr}\n\nTranscript:\n` +
      transcript.map((t) => `[${t.speaker}]: ${t.text}`).join("\n");
    const blob = new Blob([blobContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${callId}_recording_transcript.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const progressPercent = Math.min(100, Math.max(0, (currentTime / totalSeconds) * 100));

  return (
    <div className={`bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white rounded-2xl ${compact ? "p-4" : "p-5"} shadow-xl border border-slate-700/60 relative overflow-hidden`}>
      {/* Decorative background glow */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header Info */}
      <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400">
            <Headphones className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-blue-300">{callId}</span>
              <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded font-mono">
                {isPlaying ? "PLAYING" : "AUDIO READY"}
              </span>
            </div>
            <p className="text-xs font-medium text-slate-300 truncate max-w-[180px] sm:max-w-none">
              AI Recording · {customerName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCyclePlaybackRate}
            className="px-2 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-700/60 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-600/50 cursor-pointer"
            title="Playback Speed"
          >
            {playbackRate}x
          </button>
          <button
            onClick={handleDownload}
            className="w-7 h-7 flex items-center justify-center rounded-md bg-slate-700/60 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-600/50 cursor-pointer"
            title="Download Recording"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Waveform Bar Visualizer */}
      <div className="relative mb-3 pt-1 pb-1 z-10">
        <div
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percentage = clickX / rect.width;
            handleSeek(percentage * totalSeconds);
          }}
          className="flex items-end justify-between gap-[3px] h-10 cursor-pointer group px-1"
        >
          {WAVEFORM_BARS.map((height, i) => {
            const barPercent = (i / WAVEFORM_BARS.length) * 100;
            const isPlayed = barPercent <= progressPercent;
            const isCurrent = Math.abs(barPercent - progressPercent) < 3 && isPlaying;
            return (
              <div
                key={i}
                style={{ height: `${height}%` }}
                className={`w-full rounded-full transition-all duration-150 ${
                  isCurrent
                    ? "bg-emerald-400 scale-y-125 shadow-md shadow-emerald-500/50"
                    : isPlayed
                    ? "bg-gradient-to-t from-blue-500 to-cyan-400"
                    : "bg-slate-700/70 group-hover:bg-slate-600/80"
                }`}
              />
            );
          })}
        </div>

        {/* Progress Slider Track */}
        <input
          type="range"
          min={0}
          max={totalSeconds}
          step={0.1}
          value={currentTime}
          onChange={(e) => handleSeek(parseFloat(e.target.value))}
          className="w-full h-1.5 bg-slate-700/50 rounded-lg appearance-none cursor-pointer accent-blue-500 mt-2"
        />
      </div>

      {/* Time & Controls Bar */}
      <div className="flex items-center justify-between gap-3 relative z-10">
        <div className="text-[11px] font-mono text-slate-400 shrink-0">
          <span className="text-white font-semibold">{formatTime(currentTime)}</span>
          <span className="text-slate-500 mx-1">/</span>
          <span>{formatTime(totalSeconds)}</span>
        </div>

        {/* Center Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSkip(-5)}
            className="w-7 h-7 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700/60 transition-colors cursor-pointer"
            title="Skip -5s"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleTogglePlay}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg transition-all transform active:scale-95 cursor-pointer ${
              isPlaying
                ? "bg-amber-500 hover:bg-amber-600 shadow-amber-500/30"
                : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/30"
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>

          <button
            onClick={() => handleSkip(5)}
            className="w-7 h-7 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700/60 transition-colors cursor-pointer"
            title="Skip +5s"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Volume Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={handleToggleMute}
            className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted || volume === 0 ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
          {!compact && (
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              className="w-14 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500 hidden sm:block"
            />
          )}
        </div>
      </div>

      {/* Currently Spoken Live Subtitle Banner */}
      {isPlaying && activeLineIdx !== null && transcript[activeLineIdx] && (
        <div className="mt-3 pt-2.5 border-t border-slate-700/50 flex items-start gap-2 animate-fadeIn">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed text-slate-200 italic">
            <span className="font-semibold text-blue-300 not-italic mr-1">
              [{transcript[activeLineIdx].speaker}]:
            </span>
            &quot;{transcript[activeLineIdx].text}&quot;
          </p>
        </div>
      )}
    </div>
  );
}
