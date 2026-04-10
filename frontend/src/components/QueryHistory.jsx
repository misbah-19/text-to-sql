import React from 'react';
import { Clock, Trash2, ArrowRight } from 'lucide-react';

const QueryHistory = ({ history, onSelectQuery, onClearHistory }) => {
  if (!history || history.length === 0) {
    return (
      <div className="bg-darkPanel border border-darkBorder rounded-xl p-6 shadow-xl flex flex-col items-center text-center">
        <Clock className="w-8 h-8 text-gray-600 mb-3" />
        <h3 className="text-gray-300 font-medium text-sm mb-1">No History Yet</h3>
        <p className="text-xs text-gray-500">Your recent queries will appear here</p>
      </div>
    );
  }

  return (
    <div className="bg-darkPanel border border-darkBorder rounded-xl overflow-hidden shadow-xl sticky top-6">
      <div className="px-4 py-3 border-b border-darkBorder flex justify-between items-center bg-darkBg/50">
        <h3 className="font-semibold text-gray-200 text-sm flex items-center">
          <Clock className="w-4 h-4 mr-2 text-accent" />
          Recent Queries
        </h3>
        <button 
          onClick={onClearHistory}
          className="text-gray-500 hover:text-red-400 transition-colors p-1"
          title="Clear history"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      
      <div className="max-h-[calc(100vh-200px)] overflow-y-auto scrollbar-thin">
        <ul className="divide-y divide-darkBorder/50">
          {history.map((item, index) => (
            <li key={index} className="group">
              <button
                onClick={() => onSelectQuery(item.text, item.useLlm)}
                className="w-full text-left px-4 py-3 hover:bg-darkBg transition-colors flex justify-between items-start"
              >
                <div className="pr-2 text-sm text-gray-400 group-hover:text-gray-200 transition-colors line-clamp-2">
                  {item.text}
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-primary transition-colors flex-shrink-0 mt-0.5" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default QueryHistory;
