import React, { useEffect, useRef, useState } from "react";

interface DecryptedTextProps {
  text: string;
  speed?: number;
  step?: number;
  className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+";

const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  speed = 40,
  step = 2,
  className = "",
}) => {
  const [output, setOutput] = useState("");
  const frameRef = useRef(0);
  const queueRef = useRef<any[]>([]);
  const containerRef = useRef<HTMLSpanElement>(null);

  const scramble = (targetText: string) => {
    let oldText = output;
    const length = targetText.length;

    if (!oldText) {
      oldText = Array.from(
        { length },
        () => CHARS[Math.floor(Math.random() * CHARS.length)],
      ).join("");
      setOutput(oldText);
    }

    queueRef.current = [];
    for (let i = 0; i < length; i++) {
      queueRef.current.push({
        from: oldText[i],
        to: targetText[i] || "",
        start: Math.floor(Math.random() * 20),
        end: Math.floor(Math.random() * 20) + 20,
      });
    }

    frameRef.current = 0;
    tick();
  };

  const tick = () => {
    const nextOutput = [];
    let complete = 0;

    for (let i = 0; i < queueRef.current.length; i++) {
      const { from, to, start, end } = queueRef.current[i];
      let char = "";

      if (frameRef.current < start) {
        char = from;
      } else if (frameRef.current >= end) {
        char = to;
        complete++;
      } else {
        char = CHARS[Math.floor(Math.random() * CHARS.length)];
      }

      nextOutput.push(char);
    }

    setOutput(nextOutput.join(""));

    if (complete === queueRef.current.length) return;

    frameRef.current += step;
    setTimeout(tick, speed);
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          scramble(text);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleHover = () => {
    scramble(text);
  };

  return (
    <span ref={containerRef} onMouseEnter={handleHover} className={className}>
      {output}
    </span>
  );
};

export default DecryptedText;
