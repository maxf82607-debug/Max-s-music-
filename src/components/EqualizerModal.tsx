import React, { useState, useEffect, useRef } from 'react';
import { X, Sliders, Zap, Volume2, Sparkles, RotateCcw, Power, Radio } from 'lucide-react';
import {
  audioEngine,
  EqualizerSettings,
  FREQUENCY_BANDS,
  PRESETS
} from '../services/audioEngine';

interface EqualizerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EqualizerModal: React.FC<EqualizerModalProps> = ({ isOpen, onClose }) => {
  const [settings, setSettings] = useState<EqualizerSettings>(audioEngine.getSettings());
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSettings(audioEngine.getSettings());
    }
  }, [isOpen]);

  const updateSettings = (newVal: Partial<EqualizerSettings>) => {
    const updated = { ...settings, ...newVal };
    setSettings(updated);
    audioEngine.saveSettings(updated);
  };

  const handleSelectPreset = (name: string) => {
    if (PRESETS[name]) {
      updateSettings({
        preset: name,
        bands: [...PRESETS[name]]
      });
    }
  };

  const handleBandChange = (index: number, val: number) => {
    const newBands = [...settings.bands];
    newBands[index] = val;
    updateSettings({
      preset: 'Custom',
      bands: newBands
    });
  };

  const handleReset = () => {
    handleSelectPreset('Flat');
    updateSettings({
      bassBoost: 0,
      volumeBoost: 100,
      trebleBoost: 0,
      spatial3D: false
    });
  };

  // Draw Frequency Curve Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerY = height / 2;

    ctx.clearRect(0, 0, width, height);

    // Draw Grid lines
    ctx.strokeStyle = 'rgba(0, 87, 184, 0.2)';
    ctx.lineWidth = 1;

    // dB grid
    [-10, 0, 10].forEach((db) => {
      const y = centerY - (db / 12) * (height * 0.4);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    });

    if (!settings.enabled) {
      // Flat line when disabled
      ctx.beginPath();
      ctx.strokeStyle = '#666';
      ctx.lineWidth = 2;
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();
      return;
    }

    // Plot EQ Curve
    ctx.beginPath();
    ctx.lineWidth = 3;
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, '#00C2FF');
    gradient.addColorStop(0.5, '#0057B8');
    gradient.addColorStop(1, '#3B82F6');
    ctx.strokeStyle = gradient;

    const points = settings.bands.map((db, i) => {
      const x = (i / (settings.bands.length - 1)) * (width - 20) + 10;
      // Add bass boost & treble boost weighting to visual curve
      let extraDb = 0;
      if (i <= 2) extraDb += (settings.bassBoost / 100) * 6;
      if (i >= 7) extraDb += (settings.trebleBoost / 100) * 5;

      const totalDb = Math.min(12, Math.max(-12, db + extraDb));
      const y = centerY - (totalDb / 12) * (height * 0.4);
      return { x, y };
    });

    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 0; i < points.length - 1; i++) {
      const xc = (points[i].x + points[i + 1].x) / 2;
      const yc = (points[i].y + points[i + 1].y) / 2;
      ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
    }
    ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
    ctx.stroke();

    // Fill under curve
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    const fillGradient = ctx.createLinearGradient(0, 0, 0, height);
    fillGradient.addColorStop(0, 'rgba(0, 194, 255, 0.2)');
    fillGradient.addColorStop(1, 'rgba(0, 31, 84, 0.05)');
    ctx.fillStyle = fillGradient;
    ctx.fill();

    // Draw band dots
    points.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#00C2FF';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  }, [settings]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-[#0B1528] border border-[#001F54] rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto flex flex-col shadow-[0_0_50px_rgba(0,194,255,0.3)]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#001F54] bg-[#030712]/90 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#001F54] text-[#00C2FF] shadow-[0_0_15px_rgba(0,194,255,0.4)]">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span>Sound Booster & Equalizer</span>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#001F54] text-[#00C2FF] border border-[#00C2FF]/40">
                  HD Audio
                </span>
              </h2>
              <p className="text-[11px] text-[#B3B3B3]">Precision 10-Band EQ & Bass Gain Engine</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => updateSettings({ enabled: !settings.enabled })}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
                settings.enabled
                  ? 'bg-emerald-600 text-white shadow-[0_0_12px_rgba(16,185,129,0.5)]'
                  : 'bg-[#030712] text-gray-400 hover:text-white border border-[#001F54]'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              <span>{settings.enabled ? 'EQ ON' : 'EQ OFF'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-[#B3B3B3] hover:text-white rounded-xl bg-[#030712] hover:bg-[#001F54] border border-[#001F54] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-6 flex-1">
          {/* Curve Visualization */}
          <div className="relative bg-[#030712] border border-[#001F54] rounded-xl p-3 shadow-inner">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#00C2FF] flex items-center gap-1">
                <Radio className="w-3 h-3 text-[#00C2FF]" /> Spectrum Curve Response
              </span>
              <span className="text-[10px] text-[#B3B3B3] font-bold">
                {settings.enabled ? `Preset: ${settings.preset}` : 'Bypassed'}
              </span>
            </div>
            <canvas ref={canvasRef} width={500} height={100} className="w-full h-24 block" />
          </div>

          {/* Preset Buttons */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-white uppercase tracking-wider">Audio Presets</label>
              <button
                onClick={handleReset}
                className="text-[11px] text-[#00C2FF] hover:underline flex items-center gap-1 font-semibold"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(PRESETS).map((pName) => (
                <button
                  key={pName}
                  onClick={() => handleSelectPreset(pName)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    settings.preset === pName
                      ? 'bg-[#001F54] text-white border border-[#00C2FF] shadow-[0_0_10px_rgba(0,194,255,0.4)]'
                      : 'bg-[#030712] border border-[#001F54] text-[#B3B3B3] hover:text-white hover:bg-[#001F54]'
                  }`}
                >
                  {pName}
                </button>
              ))}
            </div>
          </div>

          {/* Sound Boosters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#030712] p-4 rounded-xl border border-[#001F54]">
            {/* Bass Booster Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#FFC107]" /> Bass Booster
                </span>
                <span className="text-xs font-mono font-bold text-[#FFC107]">
                  +{settings.bassBoost}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.bassBoost}
                onChange={(e) => updateSettings({ bassBoost: Number(e.target.value) })}
                className="w-full accent-[#FFC107] h-2 bg-[#001F54] rounded-lg cursor-pointer"
              />
            </div>

            {/* Volume Booster Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-[#00C2FF]" /> Super Gain Boost
                </span>
                <span className="text-xs font-mono font-bold text-[#00C2FF]">
                  {settings.volumeBoost}%
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="200"
                value={settings.volumeBoost}
                onChange={(e) => updateSettings({ volumeBoost: Number(e.target.value) })}
                className="w-full accent-[#00C2FF] h-2 bg-[#001F54] rounded-lg cursor-pointer"
              />
            </div>

            {/* Treble / Clarity Boost */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-purple-400" /> Clarity / Treble
                </span>
                <span className="text-xs font-mono font-bold text-purple-400">
                  +{settings.trebleBoost}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.trebleBoost}
                onChange={(e) => updateSettings({ trebleBoost: Number(e.target.value) })}
                className="w-full accent-purple-400 h-2 bg-[#001F54] rounded-lg cursor-pointer"
              />
            </div>

            {/* 3D Spatial Audio Switch */}
            <div className="flex items-center justify-between bg-[#0B1528] p-2.5 rounded-lg border border-[#001F54]">
              <div>
                <span className="text-xs font-bold text-white block">3D Spatial Surround</span>
                <span className="text-[10px] text-[#B3B3B3]">Enhanced soundstage depth</span>
              </div>
              <button
                onClick={() => updateSettings({ spatial3D: !settings.spatial3D })}
                className={`w-11 h-6 rounded-full transition-colors p-1 relative ${
                  settings.spatial3D ? 'bg-[#00C2FF]' : 'bg-[#001F54]'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    settings.spatial3D ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* 10-Band Sliders Section */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              10-Band Frequency Equalizer (-12dB to +12dB)
            </h3>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 bg-[#030712] p-3 rounded-xl border border-[#001F54]">
              {FREQUENCY_BANDS.map((freq, idx) => (
                <div key={freq} className="flex flex-col items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-[#00C2FF]">
                    {settings.bands[idx] > 0 ? `+${settings.bands[idx]}` : settings.bands[idx]}
                  </span>
                  <div className="h-28 flex items-center justify-center">
                    <input
                      type="range"
                      min="-12"
                      max="12"
                      step="1"
                      value={settings.bands[idx]}
                      onChange={(e) => handleBandChange(idx, Number(e.target.value))}
                      className="h-24 w-1.5 accent-[#00C2FF] bg-[#001F54] rounded-lg cursor-pointer [writing-mode:vertical-lr] [direction:rtl]"
                    />
                  </div>
                  <span className="text-[9px] font-black text-[#B3B3B3] uppercase">{freq}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
