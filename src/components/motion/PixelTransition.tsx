import React, { useEffect, useRef } from "react";

interface PixelTransitionImageProps {
  src: string;
  duration?: number;
  className?: string;
}

const PixelTransitionImage: React.FC<PixelTransitionImageProps> = ({
  src,
  duration = 1200,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = src;
    img.crossOrigin = "anonymous";
    imgRef.current = img;

    img.onload = () => {
      const updateCanvasSize = () => {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
      };

      updateCanvasSize();

      let pixels = 50;
      const start = performance.now();

      const frame = () => {
        const rect = canvas.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const now = performance.now();
        const progress = Math.min((now - start) / duration, 1);

        pixels = Math.max(1, 50 - 49 * progress);
        const scaledW = Math.ceil(width / pixels);
        const scaledH = Math.ceil(height / pixels);

        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, width, height);

        ctx.drawImage(img, 0, 0, scaledW, scaledH);
        ctx.drawImage(canvas, 0, 0, scaledW, scaledH, 0, 0, width, height);

        if (progress < 1) requestAnimationFrame(frame);
      };

      frame();

      const onResize = () => {
        updateCanvasSize();
        const rect = canvas.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
      };

      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    };
  }, [src, duration]);

  return <canvas ref={canvasRef} className={className} />;
};

export default PixelTransitionImage;
