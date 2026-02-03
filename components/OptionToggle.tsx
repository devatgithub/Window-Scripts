import React from 'react';
import { Check, Info } from 'lucide-react';

interface OptionToggleProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  isDangerous?: boolean;
}

const OptionToggle: React.FC<OptionToggleProps> = ({ 
  label, 
  description, 
  checked, 
  onChange,
  isDangerous = false
}) => {
  return (
    <div 
      className={`
        relative overflow-hidden rounded-xl border p-4 transition-all duration-200 cursor-pointer
        ${checked 
          ? 'bg-slate-900/50 border-cyan-500/50 shadow-[0_0_15px_-3px_rgba(6,182,212,0.15)]' 
          : 'bg-slate-900/20 border-slate-800 hover:border-slate-700'
        }
      `}
      onClick={() => onChange(!checked)}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-semibold ${checked ? 'text-cyan-400' : 'text-slate-300'}`}>
              {label}
            </h3>
            {isDangerous && (
               <span className="text-[10px] uppercase tracking-wider font-bold bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full border border-amber-500/20">
                 Caution
               </span>
            )}
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">
            {description}
          </p>
        </div>
        
        <div className={`
          flex h-6 w-11 flex-none items-center rounded-full transition-colors duration-200
          ${checked ? 'bg-cyan-500' : 'bg-slate-700'}
        `}>
          <span className={`
            inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ml-1
            ${checked ? 'translate-x-5' : 'translate-x-0'}
          `} />
        </div>
      </div>
      
      {/* Visual flair for active state */}
      {checked && (
        <div className="absolute -bottom-4 -right-4 text-cyan-500/5">
          <Check size={80} strokeWidth={3} />
        </div>
      )}
    </div>
  );
};

export default OptionToggle;
