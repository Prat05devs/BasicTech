import React from 'react';
import { Sparkles } from 'lucide-react';

export const BUILT_WITH = 'Claude (Anthropic)';

export const BuiltWithClaudeBadge: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    className={`inline-flex items-center gap-1 text-[10px] font-mono tracking-wider uppercase bg-[#f5ede6] text-[#b4532a] px-2 py-1 rounded-sm ${className}`}
  >
    <Sparkles className="w-3 h-3" aria-hidden="true" />
    Built with Claude
  </span>
);
