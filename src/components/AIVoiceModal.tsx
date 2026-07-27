import React, { useState, useEffect } from 'react';
import { Mic, MicOff, X, Sparkles, Send, Volume2, CheckCircle2 } from 'lucide-react';
import { voiceSearchEngine } from '../ai/voiceSearch';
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
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [textInput, setTextInput] = useState('');
  const [statusMessage, setStatusMessage] = useState('Listening... Speak now!');
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setTextInput('');
      setTranscript('');
      const supported = voiceSearchEngine.checkSupport();
      setIsSupported(supported);
      if (supported) {
        startListening();
      } else {
        setIsListening(false);
        setStatusMessage('Voice recognition is not available in this browser. Tap or type a command below.');
      }
    } else {
      voiceSearchEngine.stopListening();
      setIsListening(false);
      setTranscript('');
    }
  }, [isOpen]);

  const startListening = () => {
    const supported = voiceSearchEngine.checkSupport();
    if (!supported) {
      setIsSupported(false);
      setIsListening(false);
      setStatusMessage('Voice recognition is not supported in this environment. Tap or type a command below.');
      return;
    }

    setIsListening(true);
    setStatusMessage('Listening... Speak a command like "Play Afrobeats"');

    voiceSearchEngine.listen(
      (result) => {
        setIsListening(false);
        setTranscript(result.transcript);
        setStatusMessage(result.message);
        setTimeout(() => {
          onVoiceCommand(result);
          onClose();
        }, 1000);
      },
      (errorMsg) => {
        setIsListening(false);
        setStatusMessage(errorMsg || 'Microphone access is restricted. Tap or type a command below.');
      }
    );
  };

  const handleSimulatedCommand = (cmdText: string) => {
    if (!cmdText.trim()) return;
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

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-[#030712] border border-[#00C2FF]/40 rounded-3xl max-w-md w-full p-6 text-center shadow-2xl relative space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-full hover:bg-[#001F54]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00C2FF]/10 text-[#00C2FF] border border-[#00C2FF]/30 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Max Fire Voice AI
          </div>
        </div>

        {/* Pulse Mic Circle */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          {isListening && (
            <div className="absolute inset-0 rounded-full bg-[#00C2FF]/20 animate-ping" />
          )}
          <button
            onClick={startListening}
            title={isListening ? 'Listening...' : 'Click to retry microphone'}
            className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-2xl transition-all ${
              isListening
                ? 'bg-gradient-to-tr from-[#0057B8] via-[#00C2FF] to-[#FFC107] scale-105 shadow-[#00C2FF]/50'
                : 'bg-[#001F54] border border-[#00C2FF]/40 hover:border-[#00C2FF]'
            }`}
          >
            {isListening ? (
              <Mic className="w-8 h-8 animate-bounce" />
            ) : (
              <MicOff className="w-8 h-8 text-gray-400" />
            )}
          </button>
        </div>

        <div>
          <p className="text-sm font-bold text-white min-h-[2rem]">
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

