import { useEffect, useRef } from 'react';

export default function WaveformCanvas({ isActive, analyserNode, dataArray, isSpeaking }) {
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const lastFrameTimeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const draw = (timestamp) => {
      if (!isActive && !isSpeaking) {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
          animationFrameRef.current = null;
        }
        return;
      }

      if (timestamp - lastFrameTimeRef.current < 16.67) {
        animationFrameRef.current = requestAnimationFrame(draw);
        return;
      }
      lastFrameTimeRef.current = timestamp;

      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, width, height);

      if (analyserNode && dataArray && isActive) {
        analyserNode.getByteFrequencyData(dataArray);

        const barCount = 64;
        const barWidth = width / barCount;
        const gap = 2;

        for (let i = 0; i < barCount; i++) {
          const value = dataArray[Math.floor((i * dataArray.length) / barCount)];
          const barHeight = (value / 255) * height * 0.8;
          const x = i * barWidth;
          const y = height / 2 - barHeight / 2;

          const gradient = ctx.createLinearGradient(0, 0, 0, height);
          gradient.addColorStop(0, '#14b8a6');
          gradient.addColorStop(1, '#a855f7');

          ctx.fillStyle = gradient;
          ctx.fillRect(x, y, barWidth - gap, barHeight);
        }
      } else if (isSpeaking) {
        const time = timestamp / 1000;
        const barCount = 64;
        const barWidth = width / barCount;
        const gap = 2;

        for (let i = 0; i < barCount; i++) {
          const wave1 = Math.sin(time * 2 + i * 0.2) * 0.5 + 0.5;
          const wave2 = Math.sin(time * 3 + i * 0.15) * 0.3 + 0.3;
          const barHeight = (wave1 * wave2) * height * 0.6;
          const x = i * barWidth;
          const y = height / 2 - barHeight / 2;

          const gradient = ctx.createLinearGradient(0, 0, 0, height);
          gradient.addColorStop(0, '#a855f7');
          gradient.addColorStop(1, '#14b8a6');

          ctx.fillStyle = gradient;
          ctx.fillRect(x, y, barWidth - gap, barHeight);
        }
      }

      animationFrameRef.current = requestAnimationFrame(draw);
    };

    if (isActive || isSpeaking) {
      animationFrameRef.current = requestAnimationFrame(draw);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isActive, analyserNode, dataArray, isSpeaking]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-32 rounded-lg"
      aria-label="Audio waveform visualization"
      role="img"
    />
  );
}
