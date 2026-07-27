import React, { useState } from 'react';
import { Play, CheckCircle2, XCircle, Shield, Music, UserCheck, RefreshCw, FileCheck } from 'lucide-react';
import { testRunner, TestSuiteSummary } from '../../services/testRunner';

export const TestRunnerPage: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [summary, setSummary] = useState<TestSuiteSummary | null>(null);

  const handleExecuteTests = async () => {
    setIsRunning(true);
    try {
      // Small artificial delay for visual feedback
      await new Promise(res => setTimeout(res, 400));
      const res = await testRunner.runAllTests();
      setSummary(res);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-900/80 border border-gray-800 p-6 rounded-3xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded-xl">
              <FileCheck className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-bold text-white">Automated QA & CI/CD Test Suite</h1>
          </div>
          <p className="text-xs text-gray-400">
            Execute production verification suites covering Security, Rate Limits, Audio Playback, SemVer, and Admin Controls.
          </p>
        </div>

        <button
          onClick={handleExecuteTests}
          disabled={isRunning}
          className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-semibold text-xs rounded-xl shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 self-start sm:self-auto"
        >
          {isRunning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" /> Executing Suite...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" /> Run Full Test Suite
            </>
          )}
        </button>
      </div>

      {/* Summary Box */}
      {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-gray-900/80 border border-gray-800 p-5 rounded-2xl">
            <span className="text-xs font-medium text-gray-400 block mb-1">Total Executed</span>
            <p className="text-2xl font-bold text-white">{summary.totalTests}</p>
          </div>
          <div className="bg-gray-900/80 border border-emerald-500/30 p-5 rounded-2xl bg-emerald-950/10">
            <span className="text-xs font-medium text-emerald-400 block mb-1">Passed Tests</span>
            <p className="text-2xl font-bold text-emerald-400">{summary.passedCount}</p>
          </div>
          <div className="bg-gray-900/80 border border-rose-500/30 p-5 rounded-2xl bg-rose-950/10">
            <span className="text-xs font-medium text-rose-400 block mb-1">Failed Tests</span>
            <p className="text-2xl font-bold text-rose-400">{summary.failedCount}</p>
          </div>
          <div className="bg-gray-900/80 border border-gray-800 p-5 rounded-2xl">
            <span className="text-xs font-medium text-gray-400 block mb-1">Duration</span>
            <p className="text-2xl font-bold text-white">{summary.durationMs} ms</p>
          </div>
        </div>
      )}

      {/* Detailed Results List */}
      {summary ? (
        <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-bold text-white border-b border-gray-800 pb-3">Detailed Assertion Results</h3>
          <div className="space-y-2">
            {summary.results.map((r) => (
              <div
                key={r.id}
                className={`p-3.5 rounded-xl border flex items-start justify-between gap-4 text-xs transition-colors ${
                  r.passed
                    ? 'bg-gray-950/60 border-gray-800/80 hover:border-emerald-500/30'
                    : 'bg-rose-950/20 border-rose-500/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  {r.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-mono text-gray-400 text-[11px]">{r.id}</span>
                      <span className="font-semibold text-white">{r.name}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-gray-800 text-gray-300 font-mono">
                        {r.category}
                      </span>
                    </div>
                    {r.error && <p className="text-rose-400 font-mono text-[11px] mt-1">{r.error}</p>}
                  </div>
                </div>

                <span className="text-[11px] font-mono text-gray-500 flex-shrink-0">{r.durationMs}ms</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-gray-900/40 border border-dashed border-gray-800 rounded-2xl p-12 text-center">
          <FileCheck className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <h3 className="text-sm font-semibold text-gray-300">Test Suite Idle</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1">
            Click "Run Full Test Suite" above to execute all security, playback, rate limiting, and system assertions.
          </p>
        </div>
      )}
    </div>
  );
};
