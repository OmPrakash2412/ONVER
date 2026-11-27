'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AmbientVideoBackdropProps {
  posterImage?: string;
  videoSrc?: string;
  overlayClassName?: string;
}

/**
 * Renders a smooth, muted, looping ambient video/motion backdrop.
 * Uses a real <video> element when videoSrc is provided and falls back
 * seamlessly to a lightweight 60fps HTML5 canvas motion stream + poster image
 * so playback never breaks on slow or offline connections.
 */
export function AmbientVideoBackdrop({
  posterImage = 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=1200&auto=format&fit=crop&q=80',
  videoSrc = 'https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4',
  overlayClassName = 'bg-gradient-to-r from-[#0B253A]/85 via-[#123B5D]/75 to-[#0B253A]/68',
}: AmbientVideoBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(!videoSrc);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let t = 0;

    const render = () => {
      t += 0.008;
      const w = (canvas.width = canvas.offsetWidth || 640);
      const h = (canvas.height = canvas.offsetHeight || 260);

      ctx.clearRect(0, 0, w, h);

      // Soft moving ambient light orbs in ONVER Navy & Blue
      const g1 = ctx.createRadialGradient(
        w * (0.25 + 0.12 * Math.sin(t)),
        h * (0.35 + 0.15 * Math.cos(t * 0.8)),
        10,
        w * 0.3,
        h * 0.4,
        w * 0.55
      );
      g1.addColorStop(0, 'rgba(37, 99, 235, 0.38)');
      g1.addColorStop(1, 'rgba(11, 37, 58, 0)');

      const g2 = ctx.createRadialGradient(
        w * (0.78 + 0.1 * Math.cos(t * 0.7)),
        h * (0.6 + 0.15 * Math.sin(t * 1.1)),
        10,
        w * 0.75,
        h * 0.6,
        w * 0.5
      );
      g2.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
      g2.addColorStop(1, 'rgba(11, 37, 58, 0)');

      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {posterImage && (
        <img
          src={posterImage}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-35 scale-105"
        />
      )}

      {videoSrc && !videoFailed && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={posterImage}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
