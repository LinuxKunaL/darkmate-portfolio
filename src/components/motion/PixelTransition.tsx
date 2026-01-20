import React, { useEffect, useRef } from "react";

interface PixelTransitionImageProps {
  src: string;
  width: number;
  height: number;
  duration?: number; // in ms
  className?: string;
}

const PixelTransitionImage: React.FC<PixelTransitionImageProps> = ({
  src,
  width,
  height,
  duration = 1200,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = src;
    img.crossOrigin = "anonymous";

    img.onload = () => {
      let pixels = 50; // start block size
      const start = performance.now();

      const frame = () => {
        const now = performance.now();
        const progress = Math.min((now - start) / duration, 1);

        // Ease-out effect for smooth transition
        pixels = Math.max(1, 50 - 49 * progress);

        // Draw pixelated
        const scaled = Math.ceil(width / pixels);
        const scaledHeight = Math.ceil(height / pixels);

        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, width, height);

        ctx.drawImage(img, 0, 0, scaled, scaledHeight);
        ctx.drawImage(canvas, 0, 0, scaled, scaledHeight, 0, 0, width, height);

        if (progress < 1) {
          requestAnimationFrame(frame);
        }
      };

      frame();
    };
  }, [src, duration, width, height]);

  return <canvas ref={canvasRef} width={width} height={height} className={className} />;
};

export default PixelTransitionImage;
