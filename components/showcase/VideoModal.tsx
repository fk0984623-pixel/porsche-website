"use client";

"use no memo";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Pause, Volume2, VolumeX, Maximize, Minimize } from "lucide-react";
import Image from "next/image";
import type { Model } from "@/lib/models";
import { useFocusTrap } from "@/components/a11y/useFocusTrap";

type VideoModalProps = {
  model: Model | null;
  onClose: () => void;
};

export default function VideoModal({ model, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const domRef = useRef<HTMLDivElement>(null);
  const focusTrapRef = useFocusTrap(!!model);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const videoSrc = model?.video;

  const togglePlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video || hasError) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
        progressIntervalRef.current = setInterval(() => {
          if (video.duration) {
            setProgress((video.currentTime / video.duration) * 100);
          }
        }, 100);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
    }
  }, [hasError]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const container = domRef.current;
    if (!container) return;

    if (!document.fullscreenElement) {
      await container.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  }, []);

  const handleSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const time = (parseFloat(e.target.value) / 100) * video.duration;
    video.currentTime = time;
    setProgress(parseFloat(e.target.value));
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (!model) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [model]);

  useEffect(() => {
    if (!model) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFullscreen && document.fullscreenElement) {
          document.exitFullscreen();
        } else {
          onClose();
        }
      }
      if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        togglePlay();
      }
      if (e.key === "m" || e.key === "M") {
        toggleMute();
      }
      if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [model, isFullscreen, onClose, togglePlay, toggleMute, toggleFullscreen]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  return (
    <AnimatePresence>
      {model && videoSrc && (
        <motion.div
          ref={focusTrapRef as React.RefObject<HTMLDivElement>}
          key={model.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[250] flex items-center justify-center bg-black/95 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={`${model.fullName} cinematic film`}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close video"
            className="absolute top-4 right-4 z-50 flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne transition-all duration-300 hover:border-gold/40 hover:text-gold hover:bg-white/10"
          >
            <X size={20} />
          </button>

          {/* Video container */}
          <div ref={domRef} className="relative w-full max-w-6xl px-4 sm:px-8">
            {/* Model info overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p className="section-label mb-1">{model.label}</p>
                <h2 className="font-display text-3xl text-champagne sm:text-4xl lg:text-5xl">
                  {model.fullName}
                </h2>
                <p className="mt-2 max-w-xl text-sm text-mist/80 sm:text-base">
                  {model.tagline}
                </p>
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-gold/70">
                Cinematic Film
              </p>
            </motion.div>

            {/* Video wrapper */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink shadow-[0_40px_120px_rgba(0,0,0,0.8)]"
            >
              {isLoading && !hasError && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-ink">
                  <div className="flex flex-col items-center gap-4">
                    <div className="h-12 w-12 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
                    <p className="font-mono text-xs uppercase tracking-[0.32em] text-mist">
                      Loading cinematic experience
                    </p>
                  </div>
                </div>
              )}

              {hasError && (
                <div className="relative aspect-video w-full">
                  <Image
                    src={model.image}
                    alt={model.fullName}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/60">
                    <div className="text-center">
                      <p className="font-display text-xl text-champagne mb-2">
                        Cinematic Film
                      </p>
                      <p className="text-sm text-mist">
                        Video experience coming soon
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {!hasError && (
                <>
                  <video
                    ref={videoRef}
                    src={videoSrc}
                    poster={model.image}
                    preload="metadata"
                    playsInline
                    loop
                    className="aspect-video w-full"
                    onLoadedData={() => {
                      setIsLoading(false);
                      setDuration(videoRef.current?.duration || 0);
                    }}
                    onWaiting={() => setIsLoading(true)}
                    onCanPlay={() => setIsLoading(false)}
                    onError={() => {
                      setIsLoading(false);
                      setHasError(true);
                    }}
                    onTimeUpdate={() => {
                      if (videoRef.current?.duration) {
                        setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
                      }
                    }}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  />

                  {/* Loading overlay */}
                  {isLoading && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-ink/40">
                      <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
                    </div>
                  )}

                  {/* Gradient overlays */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

                  {/* Controls */}
                  <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-3 bg-gradient-to-t from-black/80 to-transparent p-4 sm:p-6">
                    {/* Progress bar */}
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[0.65rem] text-gold/80">
                        {formatTime((progress / 100) * duration)}
                      </span>
                      <div className="relative flex-1 h-1 cursor-pointer overflow-hidden rounded-full bg-white/10">
                        <div
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-deep via-gold to-gold-light transition-all duration-100"
                          style={{ width: `${progress}%` }}
                        />
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={progress}
                          onChange={handleSeek}
                          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                          aria-label="Video progress"
                        />
                      </div>
                      <span className="font-mono text-[0.65rem] text-mist">
                        {formatTime(duration)}
                      </span>
                    </div>

                    {/* Control buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <button
                          onClick={togglePlay}
                          aria-label={isPlaying ? "Pause" : "Play"}
                          className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne transition-all duration-300 hover:border-gold/40 hover:text-gold hover:bg-white/10"
                        >
                          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                        </button>
                        <button
                          onClick={toggleMute}
                          aria-label={isMuted ? "Unmute" : "Mute"}
                          className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne transition-all duration-300 hover:border-gold/40 hover:text-gold hover:bg-white/10"
                        >
                          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                        </button>
                        <button
                          onClick={toggleFullscreen}
                          aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                          className="hidden size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne transition-all duration-300 hover:border-gold/40 hover:text-gold hover:bg-white/10 sm:flex"
                        >
                          {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
                        </button>
                      </div>

                      {/* Mobile fullscreen */}
                      <button
                        onClick={toggleFullscreen}
                        aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                        className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne transition-all duration-300 hover:border-gold/40 hover:text-gold hover:bg-white/10 sm:hidden"
                      >
                        {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
