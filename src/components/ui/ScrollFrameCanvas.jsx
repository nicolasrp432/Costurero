import React, { useEffect, useRef, useState } from 'react';

/**
 * High-performance HTML5 Canvas renderer for scroll-scrubbed video frame sequences.
 * Uses progressive preloading (frame 1 immediately, priority keyframes next, remaining frames lazily)
 * so the canvas is visible on first paint and scrubs at 60fps via GSAP ScrollTrigger.
 */
const ScrollFrameCanvas = ({
  framePathPrefix,
  frameCount = 96,
  progressRef,
  currentFrameIndex = 0,
  className = '',
  fallbackSrc,
}) => {
  const canvasRef = useRef(null);
  const imagesRef = useRef(new Array(frameCount));
  const lastDrawnRef = useRef(-1);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const getFrameSrc = (index) => {
    const padded = String(Math.min(Math.max(index + 1, 1), frameCount)).padStart(4, '0');
    return `${framePathPrefix}/frame_${padded}.webp`;
  };

  // Draw cover-fitted image on HiDPI canvas
  const drawFrame = (index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const clamped = Math.min(Math.max(Math.round(index), 0), frameCount - 1);
    let img = imagesRef.current[clamped];

    // If requested frame isn't loaded yet, scan nearest loaded frame so canvas never blanks
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < 16; offset++) {
        const prev = imagesRef.current[clamped - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[clamped + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const canvasRatio = targetW / targetH;
    const imgRatio = img.naturalWidth / img.naturalHeight;

    let drawW;
    let drawH;
    let offsetX;
    let offsetY;

    if (imgRatio > canvasRatio) {
      drawH = targetH;
      drawW = img.naturalWidth * (targetH / img.naturalHeight);
      offsetX = (targetW - drawW) / 2;
      offsetY = 0;
    } else {
      drawW = targetW;
      drawH = img.naturalHeight * (targetW / img.naturalWidth);
      offsetX = 0;
      offsetY = (targetH - drawH) / 2;
    }

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    lastDrawnRef.current = clamped;
  };

  // Progressive frame loader
  useEffect(() => {
    let cancelled = false;
    imagesRef.current = new Array(frameCount);

    const loadIndex = (i, onReady) => {
      if (cancelled || imagesRef.current[i]) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameSrc(i);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[i] = img;
        if (onReady) onReady();
      };
      imagesRef.current[i] = img;
    };

    // 1. Frame 0 immediately
    loadIndex(0, () => {
      setFirstFrameReady(true);
      drawFrame(0);
    });

    // 2. Every 6th frame as fast coarse scrub anchors
    const coarseTimer = setTimeout(() => {
      for (let i = 0; i < frameCount; i += 6) {
        loadIndex(i);
      }
    }, 60);

    // 3. Remaining frames staggered smoothly
    const fullTimer = setTimeout(() => {
      for (let i = 1; i < frameCount; i++) {
        if (i % 6 !== 0) loadIndex(i);
      }
    }, 280);

    const handleResize = () => {
      drawFrame(lastDrawnRef.current >= 0 ? lastDrawnRef.current : 0);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelled = true;
      clearTimeout(coarseTimer);
      clearTimeout(fullTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [framePathPrefix, frameCount]);

  // Render on rAF when driven by a mutable progressRef (zero React re-renders during scroll!)
  useEffect(() => {
    if (!progressRef) {
      drawFrame(currentFrameIndex);
      return;
    }

    let rafId;
    const tick = () => {
      const targetIndex = Math.round((progressRef.current || 0) * (frameCount - 1));
      if (targetIndex !== lastDrawnRef.current) {
        drawFrame(targetIndex);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [progressRef, currentFrameIndex, frameCount]);

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {!firstFrameReady && fallbackSrc && (
        <img
          src={fallbackSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block w-full h-full object-cover"
      />
    </div>
  );
};

export default ScrollFrameCanvas;
