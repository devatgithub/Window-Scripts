import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Terminal, 
  Cpu, 
  Trash2, 
  ShieldAlert, 
  Wind, 
  Download, 
  Copy, 
  RefreshCw,
  Play,
  HardDrive,
  Eraser,
  Code,
  Info
} from 'lucide-react';

import { ScriptOptions, GeneratedScript, GenerationStatus } from './types';
import { generatePowerShellScript } from './services/geminiService';
import OptionToggle from './components/OptionToggle';

const App: React.FC = () => {
  const [options, setOptions] = useState<ScriptOptions>({
    cleanTemp: true,
    cleanWindowsOld: false,
    emptyRecycleBin: true,
    flushDNS: true,
    optimizeStorage: false,
    removeBloatware: false,
    disableTelemetry: false,
    updateApps: false,
    createRestorePoint: true,
  });

  const [status, setStatus] = useState<GenerationStatus>('idle');
  const [result, setResult] = useState<GeneratedScript | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleToggle = (key: keyof ScriptOptions) => {
    setOptions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleGenerate = async () => {
    setStatus('loading');
    setResult(null);
    try {
      const generated = await generatePowerShellScript(options);
      setResult(generated);
      setStatus('success');
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (e) {
      console.error(e);
      setStatus('error');
    }
  };

  const handleCopy = () => {
    if (result?.code) {
      navigator.clipboard.writeText(result.code);
      // Could add toast notification here
      alert("Script copied to clipboard!");
    }
  };

  const handleDownload = () => {
    if (result?.code) {
      const blob = new Blob([result.code], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Win11Optimizer.ps1';
      a.click();
      window.URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-20">
      {/* Hero Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
              <Terminal className="text-cyan-400" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">Win11 Script Gen</h1>
              <p className="text-xs text-slate-400">Powered by Gemini 3 Flash</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm text-slate-500">
            <ShieldAlert size={14} />
            <span>Always review scripts before running</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10 space-y-12">
        
        {/* Intro Section */}
        <section className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Clean up & Speed up your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Windows 11</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Generate a custom PowerShell script to remove temporary files, clear old update data (Windows.old), and optimize system performance safely.
          </p>
        </section>

        {/* Configuration Grid */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px bg-slate-800 flex-1" />
            <h3 className="text-slate-400 font-medium uppercase tracking-widest text-sm">Configuration</h3>
            <div className="h-px bg-slate-800 flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <OptionToggle 
              label="System Temp Files"
              description="Deletes temporary files in %TEMP% and Windows/Temp folders to free space."
              checked={options.cleanTemp}
              onChange={() => handleToggle('cleanTemp')}
            />
            <OptionToggle 
              label="Remove Windows.old"
              description="Deletes the backup of the previous OS. Only use if you won't revert to Win 10."
              checked={options.cleanWindowsOld}
              onChange={() => handleToggle('cleanWindowsOld')}
              isDangerous={true}
            />
            <OptionToggle 
              label="Empty Recycle Bin"
              description="Permanently deletes all files currently in the Recycle Bin."
              checked={options.emptyRecycleBin}
              onChange={() => handleToggle('emptyRecycleBin')}
            />
            <OptionToggle 
              label="Flush DNS Cache"
              description="Resets the DNS resolver cache. Can fix internet connectivity issues."
              checked={options.flushDNS}
              onChange={() => handleToggle('flushDNS')}
            />
             <OptionToggle 
              label="Deep System Cleanup"
              description="Runs DISM Component Store cleanup. Takes longer but frees significant space."
              checked={options.optimizeStorage}
              onChange={() => handleToggle('optimizeStorage')}
            />
            <OptionToggle 
              label="Create Restore Point"
              description="Highly recommended. Creates a backup point before making any changes."
              checked={options.createRestorePoint}
              onChange={() => handleToggle('createRestorePoint')}
            />
            <OptionToggle 
              label="Disable Telemetry"
              description="Disables common Windows tracking and data collection services."
              checked={options.disableTelemetry}
              onChange={() => handleToggle('disableTelemetry')}
            />
             <OptionToggle 
              label="Update All Apps"
              description="Uses 'winget' to check for and install updates for all installed applications."
              checked={options.updateApps}
              onChange={() => handleToggle('updateApps')}
            />
            <OptionToggle 
              label="Remove Bloatware"
              description="Attempts to remove common pre-installed apps (e.g., News, BingWeather)."
              checked={options.removeBloatware}
              onChange={() => handleToggle('removeBloatware')}
              isDangerous={true}
            />
          </div>
        </section>

        {/* Generate Action */}
        <div className="flex flex-col items-center justify-center space-y-6 pt-8">
          <button
            onClick={handleGenerate}
            disabled={status === 'loading'}
            className={`
              group relative flex items-center gap-3 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300
              ${status === 'loading' 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 hover:scale-105 hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.4)]'
              }
            `}
          >
            {status === 'loading' ? (
              <>
                <RefreshCw className="animate-spin" />
                Generating Script...
              </>
            ) : (
              <>
                <Cpu />
                Generate Optimization Script
              </>
            )}
          </button>
          
          {status === 'error' && (
             <div className="text-red-400 bg-red-950/20 border border-red-900/50 px-4 py-2 rounded-lg">
               Failed to generate script. Please check API Key configuration.
             </div>
          )}
        </div>

        {/* Results Section */}
        {result && (
          <div ref={resultRef} className="animate-fade-in-up space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-slate-950/50 p-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                  </div>
                  <span className="ml-3 text-sm text-slate-400 font-mono">optimize_win11.ps1</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={handleCopy}
                    className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                    title="Copy to Clipboard"
                  >
                    <Copy size={18} />
                  </button>
                  <button 
                    onClick={handleDownload}
                    className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                    title="Download .ps1"
                  >
                    <Download size={18} />
                  </button>
                </div>
              </div>
              
              <div className="relative">
                <pre className="p-6 overflow-x-auto text-sm font-mono leading-relaxed text-cyan-50 bg-slate-950/80">
                  <code>{result.code}</code>
                </pre>
              </div>
            </div>

            <div className="bg-slate-900/30 border border-slate-800/50 p-6 rounded-xl flex gap-4">
              <div className="p-3 bg-cyan-500/10 rounded-lg h-fit">
                <Info className="text-cyan-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Instructions</h4>
                <p className="text-slate-400 mb-4">{result.explanation}</p>
                <ol className="list-decimal list-inside text-sm text-slate-400 space-y-1">
                  <li>Download the file as <code className="bg-slate-800 px-1 rounded text-slate-200">Win11Optimizer.ps1</code></li>
                  <li>Right-click the file and select <strong className="text-slate-200">Run with PowerShell</strong></li>
                  <li>You may need to accept the admin prompt.</li>
                  <li>If script execution is blocked, run PowerShell as Admin and type: <br/><code className="text-cyan-400">Set-ExecutionPolicy Unrestricted -Scope Process</code></li>
                </ol>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;