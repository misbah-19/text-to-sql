import React, { useState } from 'react';
import { Code, Copy, Check, Info } from 'lucide-react';

const SQLDisplay = ({ sql, explanation }) => {
  const [copied, setCopied] = useState(false);

  if (!sql) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-darkPanel border border-darkBorder rounded-xl overflow-hidden shadow-xl mb-6 mt-6">
      <div className="bg-darkBg border-b border-darkBorder px-4 py-3 flex justify-between items-center">
        <div className="flex items-center text-sm font-medium text-gray-300">
          <Code className="w-4 h-4 mr-2 text-primary" />
          Generated SQL
        </div>
        <button
          onClick={handleCopy}
          className="text-gray-400 hover:text-white transition-colors flex items-center text-xs"
        >
          {copied ? <Check className="w-3.5 h-3.5 mr-1 text-green-400" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
          {copied ? 'Copied!' : 'Copy code'}
        </button>
      </div>
      
      <div className="p-4 bg-[#0a0c10] overflow-x-auto scrollbar-thin">
        <pre className="text-sm text-green-400 font-mono tracking-wide">
          <code>{sql}</code>
        </pre>
      </div>

      {explanation && (
        <div className="bg-darkPanel/50 border-t border-darkBorder px-4 py-3 flex items-start text-sm text-gray-400">
          <Info className="w-4 h-4 mr-2 mt-0.5 text-accent flex-shrink-0" />
          <p>{explanation}</p>
        </div>
      )}
    </div>
  );
};

export default SQLDisplay;
