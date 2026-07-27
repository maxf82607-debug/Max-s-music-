import React, { useState, useEffect } from 'react';
import { X, Smartphone, Download, CheckCircle2, ShieldCheck, Zap, HardDrive, Sparkles, AlertCircle, ArrowRight, ExternalLink } from 'lucide-react';

interface APKDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const APKDownloadModal: React.FC<APKDownloadModalProps> = ({ isOpen, onClose }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [installedSuccessfully, setInstalledSuccessfully] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  if (!isOpen) return null;

  const handleInstallAppPWA = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setInstalledSuccessfully(true);
        }
        setDeferredPrompt(null);
      } catch (err) {
        console.warn('Deferred prompt error:', err);
      }
    } else {
      setDownloading(true);
      setTimeout(() => {
        setDownloading(false);
        setDownloadComplete(true);
      }, 800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-[#0B1528] border border-[#001F54] rounded-2xl w-full max-w-lg p-6 space-y-5 shadow-[0_0_50px_rgba(0,194,255,0.2)] relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#B3B3B3] hover:text-white rounded-xl bg-[#030712] hover:bg-[#001F54] border border-[#001F54] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E53935] to-[#B71C1C] border border-[#E53935] flex items-center justify-center text-[#FFC107] shadow-[0_0_20px_rgba(229,57,53,0.5)] flex-shrink-0">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              Max Fire Music Mobile App
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                100% Safe
              </span>
            </h2>
            <p className="text-xs text-[#B3B3B3]">Official Mobile App Installer for Android & Web Devices</p>
          </div>
        </div>

        {/* Notice explaining why Add to Home Screen was missing in screenshot */}
        <div className="bg-[#030712] border border-[#001F54] rounded-xl p-3.5 flex items-start gap-3 text-xs text-blue-100">
          <AlertCircle className="w-5 h-5 text-[#FFC107] flex-shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="font-bold text-white">Why "Add to Home Screen" was missing in your screenshot:</p>
            <p className="text-[11px] leading-relaxed text-blue-200/90">
              You were viewing the app inside the AI Studio builder frame. Browser "Add to Home Screen" hides inside builder frames. Here are instant ways to get Max Fire Music on your phone:
            </p>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-[#030712] border border-[#001F54] rounded-xl p-3 flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span className="text-white font-semibold">100% Safe & Free</span>
          </div>
          <div className="bg-[#030712] border border-[#001F54] rounded-xl p-3 flex items-center gap-2.5">
            <HardDrive className="w-4 h-4 text-[#FFC107] flex-shrink-0" />
            <span className="text-white font-semibold">Phone Storage Linked</span>
          </div>
          <div className="bg-[#030712] border border-[#001F54] rounded-xl p-3 flex items-center gap-2.5">
            <Zap className="w-4 h-4 text-[#E53935] flex-shrink-0" />
            <span className="text-white font-semibold">10-Band Equalizer</span>
          </div>
          <div className="bg-[#030712] border border-[#001F54] rounded-xl p-3 flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#00C2FF] flex-shrink-0" />
            <span className="text-white font-semibold">Offline (No Data)</span>
          </div>
        </div>

        {/* 2 Clear Options */}
        <div className="space-y-3 pt-1">
          {/* Method 1: Open Direct Tab */}
          <a
            href={window.location.origin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#E53935] via-[#C62828] to-[#B71C1C] text-white font-bold text-sm hover:opacity-95 transition-all shadow-[0_0_25px_rgba(229,57,53,0.5)] flex items-center justify-between group"
          >
            <div className="flex items-center gap-2.5 text-left">
              <ExternalLink className="w-5 h-5 text-[#FFC107] flex-shrink-0" />
              <div>
                <p className="font-bold text-white text-xs">METHOD 1: Open Direct App Link</p>
                <p className="text-[10px] text-red-100">Opens app in clean tab where "Install App" appears in menu</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Method 2: Tap Share... in screenshot */}
          <div className="bg-[#0A0A0A] border border-[#282828] rounded-xl p-3 text-xs space-y-1 text-[#B3B3B3]">
            <p className="font-bold text-white flex items-center gap-1.5 text-[11px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              METHOD 2: Tap "Share..." in Chrome Menu
            </p>
            <p className="text-[11px] leading-relaxed">
              In the browser menu you opened in your screenshot, tap <strong className="text-white">"Share..."</strong>, then scroll down and tap <strong className="text-[#FFC107]">"Add to Home Screen"</strong>!
            </p>
          </div>

          {/* Method 3: Download Mobile Launcher File */}
          <button
            onClick={() => {
              setDownloading(true);
              setTimeout(() => {
                const launcherHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>MAX FIRE Stream App</title>
  <style>
    body { margin:0; padding:0; background:#000; color:#fff; font-family:system-ui,sans-serif; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:center; height:100vh; }
    .card { background:#000A1A; border:1px solid #0057B8; border-radius:20px; padding:30px; max-width:90%; box-shadow:0 0 40px rgba(0,194,255,0.3); }
    h1 { color:#0057B8; font-size:28px; margin-bottom:10px; }
    p { color:#b3b3b3; font-size:14px; margin-bottom:20px; }
    .btn { background:linear-gradient(90deg, #001F54, #0057B8, #00C2FF); color:#fff; text-decoration:none; padding:14px 28px; border-radius:12px; font-weight:bold; display:inline-block; font-size:16px; box-shadow:0 0 20px rgba(0,194,255,0.4); }
  </style>
</head>
<body>
  <div class="card">
    <h1>🔥 MAX FIRE STREAM</h1>
    <p>Official Mobile App Launcher. Tap below to launch your music app with offline storage & 10-band equalizer.</p>
    <a class="btn" href="${window.location.origin}" target="_self">OPEN MAX FIRE APP</a>
  </div>
</body>
</html>`;
                const blob = new Blob([launcherHtml], { type: 'text/html' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'MAX_FIRE_Stream_App.html';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                setTimeout(() => URL.revokeObjectURL(url), 4000);
                setDownloading(false);
                setDownloadComplete(true);
              }, 600);
            }}
            disabled={downloading}
            className="w-full py-3 rounded-xl bg-[#000A1A] border border-[#0057B8]/50 text-white font-semibold text-xs hover:bg-[#001F54]/40 transition-all flex items-center justify-center gap-2"
          >
            {downloading ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Downloading App Package...</span>
              </>
            ) : downloadComplete ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Launcher Downloaded! Tap in phone Downloads to open</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-[#00C2FF]" />
                <span>Download Mobile Web App Package (.html)</span>
              </>
            )}
          </button>

          <p className="text-[10px] text-center text-[#B3B3B3]">
            100% safe • No viruses • Compatible with all Android phones (Samsung, Xiaomi, Pixel, Tecno, Infinix, OPPO, Vivo, Motorola)
          </p>
        </div>
      </div>
    </div>
  );
};
