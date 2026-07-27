import React from 'react';
import { Download, Sparkles, X, CheckCircle2, ShieldCheck } from 'lucide-react';
import { VersionInfo } from '../services/appUpdateService';

interface InAppUpdateModalProps {
  versionInfo: VersionInfo;
  isOpen: boolean;
  onClose: () => void;
}

export const InAppUpdateModal: React.FC<InAppUpdateModalProps> = ({ versionInfo, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-gray-900 border border-orange-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden text-white">
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-orange-500/20 border border-orange-500/30 rounded-xl text-orange-400">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-lg leading-tight">Update Available</h3>
              <p className="text-xs text-orange-400 font-mono">Max Fire v{versionInfo.latestVersion}</p>
            </div>
          </div>
          {!versionInfo.forceUpdate && (
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-gray-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <p className="text-xs text-gray-300 mb-4">
          A new production release of Max Fire Music is available with critical performance, AI features, and security enhancements.
        </p>

        {/* Release Notes */}
        <div className="bg-gray-950/70 border border-gray-800 rounded-2xl p-4 mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-orange-400" /> What's New in v{versionInfo.latestVersion}
          </h4>
          <ul className="space-y-2">
            {versionInfo.releaseNotes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {!versionInfo.forceUpdate && (
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl text-xs font-medium bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors cursor-pointer"
            >
              Later
            </button>
          )}
          <a
            href={versionInfo.downloadUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex-1 py-3 rounded-xl text-xs font-medium bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-semibold text-center transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Update Now
          </a>
        </div>
      </div>
    </div>
  );
};
