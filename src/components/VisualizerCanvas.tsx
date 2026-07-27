import React, { useEffect, useRef, useState } from 'react';
import { Activity, Radio, Disc } from 'lucide-react';

interface VisualizerCanvasProps {
  isPlaying: boolean;
  trackId?: string;
}

export const VisualizerCanvas: React.FC<VisualizerCanvasProps> = ({ isPlaying, trackId }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<'bars' | 'wave' | 'ring'>('bars');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let phase = 0;
    const barPeaks: number[] = new Array(36).fill(0);
    const barValues: number[] = new Array(36).fill(0);

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      phase += isPlaying ? 0.08 : 0.01;

      if (mode === 'bars') {
        const numBars = 36;
        const gap = 2.5;
        const barWidth = Math.max(2, (width - (numBars - 1) * gap) / numBars);

        for (let i = 0; i < numBars; i++) {
          const target = isPlaying
            ? Math.abs(
                Math.sin(phase + i * 0.22) * 0.45 +
                Math.cos(phase * 1.6 + i * 0.38) * 0.4 +
                (i % 4 === 0 ? 0.25 : 0.1)
              ) * height * 0.85
            : 4;

          barValues[i] += (target - barValues[i]) * 0.2;
          if (barValues[i] > barPeaks[i]) {
            barPeaks[i] = barValues[i];
          } else {
            barPeaks[i] -= 0.7;
            if (barPeaks[i] < 0) barPeaks[i] = 0;
          }

          const h = Math.max(3, barValues[i]);
          const x = i * (barWidth + gap);
          const y = height - h;

          const gradient = ctx.createLinearGradient(0, height, 0, 0);
          gradient.addColorStop(0, '#001F54');
          gradient.addColorStop(0.5, '#0057B8');
          gradient.addColorStop(1, '#00C2FF');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, h, [3, 3, 0, 0]);
          ctx.fill();

          if (barPeaks[i] > 3) {
            ctx.fillStyle = '#60A5FA';
            ctx.fillRect(x, Math.max(0, height - barPeaks[i] - 2), barWidth, 2);
          }
        }
      } else if (mode === 'wave') {
        ctx.beginPath();
        ctx.lineWidth = 2.5;
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, '#001F54');
        gradient.addColorStop(0.5, '#00C2FF');
        gradient.addColorStop(1, '#3B82F6');
        ctx.strokeStyle = gradient;

        const centerY = height / 2;
        for (let x = 0; x < width; x += 2) {
          const amp = isPlaying ? height * 0.35 : 3;
          const y =
            centerY +
            Math.sin(x * 0.03 + phase) * amp * 0.6 +
            Math.cos(x * 0.015 - phase * 1.2) * amp * 0.4;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.beginPath();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(0, 194, 255, 0.4)';
        for (let x = 0; x < width; x += 2) {
          const amp = isPlaying ? height * 0.25 : 2;
          const y = centerY + Math.sin(x * 0.04 - phase * 0.8) * amp;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (mode === 'ring') {
        const cx = width / 2;
        const cy = height / 2;
        const radius = Math.min(width, height) * 0.32;
        const numPoints = 30;

        ctx.beginPath();
        for (let i = 0; i < numPoints; i++) {
          const angle = (i / numPoints) * Math.PI * 2;
          const amp = isPlaying
            ? Math.sin(phase * 2 + i * 0.5) * 10 + Math.cos(phase * 1.2 + i * 0.8) * 6
            : 2;
          const r = radius + amp;
          const px = cx + Math.cos(angle) * r;
          const py = cy + Math.sin(angle) * r;

          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.lineWidth = 2;
        const gradient = ctx.createRadialGradient(cx, cy, radius * 0.5, cx, cy, radius * 1.5);
        gradient.addColorStop(0, '#00C2FF');
        gradient.addColorStop(1, '#001F54');
        ctx.strokeStyle = gradient;
        ctx.shadowColor = '#0057B8';
        ctx.shadowBlur = isPlaying ? 10 : 2;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isPlaying, mode, trackId]);

  return (
    <div className="w-full flex flex-col items-center gap-2 my-1">
      <div className="relative w-full h-16 sm:h-20 bg-[#000a1a]/70 rounded-xl border border-[#001F54]/50 p-2 overflow-hidden shadow-inner flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-1.5 right-2 flex items-center gap-1.5 bg-[#001F54]/80 px-2 py-0.5 rounded-full border border-[#0057B8]/40 backdrop-blur-md">
          <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-[#00C2FF] animate-ping' : 'bg-gray-500'}`} />
          <span className="text-[9px] font-black tracking-wider uppercase text-white">
            {isPlaying ? 'Live Spectrum' : 'Paused'}
          </span>
        </div>
      </div>

      {/* Visualizer Mode Controls */}
      <div className="flex items-center justify-center gap-1.5">
        <button
          onClick={() => setMode('bars')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase transition-all ${
            mode === 'bars'
              ? 'bg-[#0057B8] text-white shadow-sm'
              : 'bg-[#111111] text-[#B3B3B3] hover:text-white'
          }`}
        >
          <Activity className="w-3 h-3" />
          <span>Spectrum</span>
        </button>
        <button
          onClick={() => setMode('wave')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase transition-all ${
            mode === 'wave'
              ? 'bg-[#0057B8] text-white shadow-sm'
              : 'bg-[#111111] text-[#B3B3B3] hover:text-white'
          }`}
        >
          <Radio className="w-3 h-3" />
          <span>Waveform</span>
        </button>
        <button
          onClick={() => setMode('ring')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase transition-all ${
            mode === 'ring'
              ? 'bg-[#0057B8] text-white shadow-sm'
              : 'bg-[#111111] text-[#B3B3B3] hover:text-white'
          }`}
        >
          <Disc className="w-3 h-3" />
          <span>Ring</span>
        </button>
      </div>
    </div>
  );
};
