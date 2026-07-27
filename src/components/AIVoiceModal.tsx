import React, { useState, useEffect } from 'react';
import { Mic, MicOff, X, Sparkles, Send, ShieldAlert, WifiOff, AlertCircle } from 'lucide-react';
import { voiceSearchEngine, VoiceEngineStatus } from '../ai/voiceSearch';
import { VoiceSearchResult } from '../ai/types';

interface AIVoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVoiceCommand: (result: VoiceSearchResult) => void;
}

export const AIVoiceModal: React.FC<AIVoiceModalProps> = ({
  isOpen,
  onClose,
  onVoiceCommand
}) => {
  const [engineStatus, setEngineStatus] = useState<VoiceEngineStatus>('Ready');
  const [transcript, setTranscript] = useState('');
  const [textInput, setTextInput] = useState('');
  const [statusMessage, setStatusMessage] = useState('Listening... Speak a command like "Play Afrobeats"');

  useEffect(() => {
    if (isOpen) {
      setTextInput('');
      setTranscript('');
      const isSupported = voiceSearchEngine.checkSupport();
      const inPreview = voiceSearchEngine.isInIframePreview();

      if (!isSupported) {
        setEngineStatus('Unsupported Browser');
        setStatusMessage('Voice recognition is not supported in this browser. Tap or type a command below.');
      } else if (inPreview) {
        setEngineStatus('Preview Restricted');
        setStatusMessage('Voice recognition is not available in this preview. Use the deployed app or tap the command buttons.');
      } else {
        setEngineStatus('Ready');
        startListening();
      }
    } else {
      voiceSearchEngine.stopListening();
      setEngineStatus('Ready');
      setTranscript('');
    }
  }, [isOpen]);

  const startListening = () => {
    setEngineStatus('Listening');
    setStatusMessage('Listening... Speak a command now!');

    voiceSearchEngine.listen(
      (result) => {
        setEngineStatus('Processing');
        setTranscript(result.transcript);
        setStatusMessage(result.message);
        setTimeout(() => {
          onVoiceCommand(result);
          onClose();
        }, 800);
      },
      (errorMsg, status) => {
        setEngineStatus(status);
        setStatusMessage(errorMsg);
      },
      (status) => {
        setEngineStatus(status);
      }
    );
  };

  const handleSimulatedCommand = (cmdText: string) => {
    if (!cmdText.trim()) return;
    setEngineStatus('Processing');
    const result = voiceSearchEngine.parseVoiceCommand(cmdText);
    setTranscript(cmdText);
    setStatusMessage(result.message);
    setTimeout(() => {
      onVoiceCommand(result);
      onClose();
    }, 600);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (textInput.trim()) {
      handleSimulatedCommand(textInput.trim());
      setTextInput('');
    }
  };

  if (!isOpen) return null;

  const getStatusBadge = () => {
    switch (engineStatus) {
      case 'Listening':
        return {
          text: 'Listening...',
          color: 'bg-[#00C2FF]/20 text-[#00C2FF] border-[#00C2FF]/40 animate-pulse'
        };
      case 'Processing':
        return {
          text: 'Processing...',
          color: 'bg-purple-500/20 text-purple-300 border-purple-500/40 animate-pulse'
        };
      case 'Permission Required':
        return {
          text: 'Microphone Permission Needed',
          color: 'bg-amber-500/20 text-amber-300 border-amber-500/40'
        };
      case 'Preview Restricted':
        return {
          text: 'Preview Restricted',
          color: 'bg-blue-500/20 text-blue-300 border-blue-500/40'
        };
      case 'Offline':
        return {
          text: 'Offline Mode',
          color: 'bg-rose-500/20 text-rose-300 border-rose-500/40'
        };
      case 'Unsupported Browser':
        return {
          text: 'Unsupported Browser',
          color: 'bg-gray-500/20 text-gray-300 border-gray-500/40'
        };
      default:
        return {
          text: 'Ready',
          color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
        };
    }
  };

  const statusBadge = getStatusBadge();

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-[#030712] border border-[#00C2FF]/40 rounded-3xl max-w-md w-full p-6 text-center shadow-2xl relative space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-full hover:bg-[#001F54]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00C2FF]/10 text-[#00C2FF] border border-[#00C2FF]/30 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Max Fire Voice AI
          </div>
          <span className={`text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full border ${statusBadge.color}`}>
            • {statusBadge.text}
          </span>
        </div>

        {/* Pulse Mic Circle */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          {engineStatus === 'Listening' && (
            <div className="absolute inset-0 rounded-full bg-[#00C2FF]/20 animate-ping" />
          )}
          <button
            onClick={startListening}
            title={engineStatus === 'Listening' ? 'Listening...' : 'Click to retry microphone'}
            className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-2xl transition-all ${
              engineStatus === 'Listening'
                ? 'bg-gradient-to-tr from-[#0057B8] via-[#00C2FF] to-[#FFC107] scale-105 shadow-[#00C2FF]/50'
                : 'bg-[#001F54] border border-[#00C2FF]/40 hover:border-[#00C2FF]'
            }`}
          >
            {engineStatus === 'Listening' ? (
              <Mic className="w-8 h-8 animate-bounce" />
            ) : engineStatus === 'Preview Restricted' || engineStatus === 'Permission Required' ? (
              <ShieldAlert className="w-8 h-8 text-amber-400" />
            ) : engineStatus === 'Offline' ? (
              <WifiOff className="w-8 h-8 text-rose-400" />
            ) : engineStatus === 'Unsupported Browser' ? (
              <AlertCircle className="w-8 h-8 text-gray-400" />
            ) : (
              <MicOff className="w-8 h-8 text-gray-400" />
            )}
          </button>
        </div>

        <div>
          <p className="text-sm font-bold text-white min-h-[2.5rem] flex items-center justify-center px-2">
            {transcript ? `"${transcript}"` : statusMessage}
          </p>
          <p className="text-xs text-gray-400 mt-1">Hands-free speech control powered by Max Fire AI</p>
        </div>

        {/* Direct Text Input Fallback */}
        <form onSubmit={handleTextSubmit} className="flex gap-2">
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Or type a command (e.g. Play Afrobeats)..."
            className="flex-1 bg-[#001F54]/50 border border-[#00C2FF]/30 focus:border-[#00C2FF] rounded-xl px-3 py-2 text-xs text-white placeholder-gray-400 outline-none transition-all"
          />
          <button
            type="submit"
            disabled={!textInput.trim()}
            className="px-3 py-2 bg-[#0057B8] hover:bg-[#00C2FF] disabled:opacity-40 text-white rounded-xl text-xs font-medium flex items-center gap-1 transition-all"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Quick Voice Command Chips */}
        <div className="pt-2 border-t border-[#001F54]/80">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-mono mb-2.5">Try Saying or Tapping:</p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {[
              'Play Afrobeats',
              'Play my liked songs',
              'Play Phonk',
              'Find workout playlists',
              'Play Gospel'
            ].map(cmd => (
              <button
                key={cmd}
                onClick={() => handleSimulatedCommand(cmd)}
                className="px-2.5 py-1.5 rounded-xl bg-[#001F54]/40 hover:bg-[#0057B8] text-gray-200 hover:text-white border border-[#001F54] text-xs font-medium transition-all"
              >
                "{cmd}"
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


