"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectDetail } from "@/data/projectsData";

interface ProtectedVideoModalProps {
  project: ProjectDetail | null;
  originLabel?: string;
  onClose: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function ProtectedVideoModal({
  project,
  originLabel,
  onClose,
}: ProtectedVideoModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === " ") {
        e.preventDefault();
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) {
          void video.play();
        } else {
          video.pause();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || !project.videoUrl) return null;

  const isPortrait = (project.videoAspect || "9:16") === "9:16";

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    const nextTime = Number(e.target.value);
    if (!video || !Number.isFinite(nextTime)) return;
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} video preview`}
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09172c]/85 backdrop-blur-md p-4 select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
        className={`relative w-full ${
          isPortrait ? "max-w-[380px]" : "max-w-3xl"
        } rounded-2xl bg-[#0b1b33] border border-white/15 shadow-2xl overflow-hidden flex flex-col`}
      >
        {/* Minimal Header */}
        <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#09172c]">
          <div className="min-w-0 space-y-0.5">
            {originLabel && (
              <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-[#00c2ff]">
                {originLabel}
              </span>
            )}
            <h3 className="text-xs sm:text-sm font-bold text-white truncate">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Protected Video Stage */}
        <div
          className={`relative bg-black flex items-center justify-center overflow-hidden ${
            isPortrait ? "aspect-[9/16] max-h-[70vh] w-full" : "aspect-video w-full"
          }`}
        >
          <video
            ref={videoRef}
            src={project.videoUrl}
            poster={project.thumbnail}
            autoPlay
            playsInline
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            disableRemotePlayback
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
            className="w-full h-full object-contain pointer-events-none select-none"
          />

          {/* Transparent Protective Layer (blocks direct video right-click/drag & toggles play/pause) */}
          <button
            type="button"
            onClick={togglePlay}
            onContextMenu={(e) => e.preventDefault()}
            aria-label={isPlaying ? "Pause preview video" : "Play preview video"}
            className="absolute inset-0 z-10 flex items-center justify-center bg-transparent cursor-pointer focus:outline-none"
          >
            {!isPlaying && (
              <span className="w-14 h-14 rounded-full bg-[#09172c]/80 border border-white/25 text-white flex items-center justify-center shadow-lg backdrop-blur-xs">
                <svg className="w-6 h-6 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            )}
          </button>
        </div>

        {/* Minimal Custom Controls (No Download / No PiP / No Export) */}
        <div className="px-4 py-2.5 bg-[#09172c] border-t border-white/10 flex items-center gap-3 text-white">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#0066ff] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            {isPlaying ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={handleSeek}
            aria-label="Seek video"
            className="flex-1 h-1.5 accent-[#00c2ff] cursor-pointer"
          />

          <span className="text-[11px] font-mono text-slate-300 tabular-nums shrink-0">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#0066ff] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            {isMuted ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
