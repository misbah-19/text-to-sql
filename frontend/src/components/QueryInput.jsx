import React, { useState } from 'react';
import { Send, Zap, Database } from 'lucide-react';

const SAMPLE_QUERIES = [
  "Show me all customers in the USA",
  "List expensive products over $100",
  "Get the top 5 employees by salary"
];

const QueryInput = ({ onRunQuery, isLoading }) => {
  const [text, setText] = useState('');
  const [useLlm, setUseLlm] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onRunQuery(text, useLlm);
    }
  };

  const insertSample = (sample) => {
    setText(sample);
    setIsOpen(false);
  };

  return (
    <div className="bg-darkPanel border border-darkBorder rounded-xl p-6 shadow-xl relative">
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
            <div className="flex flex-col mb-4">
              <label className="text-sm font-medium text-gray-400 mb-3 flex items-center">
                <Zap className="w-3.5 h-3.5 mr-1.5 text-primary" />
                Quick Samples
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {SAMPLE_QUERIES.map((q, i) => (
                  <button
                    key={i}
                    type="button"
                    className="text-left px-3 py-2 text-xs text-gray-300 bg-darkBg border border-darkBorder rounded-lg hover:border-primary/50 hover:bg-darkPanel/50 transition-all"
                    onClick={() => insertSample(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
            
            <label className="text-sm font-medium text-gray-400 mb-2 block">Natural Language Query</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full bg-darkBg border border-darkBorder rounded-lg p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none h-32 sm:h-28 scrollbar-thin text-base sm:text-sm"
              placeholder="e.g., Show me all active orders from the past month..."
              disabled={isLoading}
            />
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <label className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative">
              <input 
                type="checkbox" 
                className="sr-only" 
                checked={useLlm} 
                onChange={() => setUseLlm(!useLlm)}
                disabled={isLoading}
              />
              <div className={`block w-12 h-6 rounded-full transition-colors ${useLlm ? 'bg-primary' : 'bg-gray-600'}`}></div>
              <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${useLlm ? 'transform translate-x-6' : ''}`}></div>
            </div>
            <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors flex items-center">
              {useLlm ? (
                <><Zap className="w-4 h-4 mr-1 text-yellow-400"/> AI Parsing (Ollama)</>
              ) : (
                <><Database className="w-4 h-4 mr-1 text-gray-400"/> Rule-Based Parsing</>
              )}
            </span>
          </label>

          <button
            type="submit"
            disabled={isLoading || !text.trim()}
            className={`w-full sm:w-auto flex items-center justify-center px-8 py-3 sm:py-2.5 rounded-lg font-medium transition-all ${
              isLoading || !text.trim()
                ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                : 'bg-primary hover:bg-primaryHover text-white shadow-lg shadow-indigo-500/30 active:scale-95'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Run Query
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default QueryInput;
