import React from 'react';
import { AlertCircle, X } from 'lucide-react';

const ErrorBanner = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg flex items-start justify-between mb-6 shadow-lg shadow-red-900/20">
      <div className="flex items-start">
        <AlertCircle className="w-5 h-5 mr-3 mt-0.5 text-red-400" />
        <div>
          <h3 className="font-bold text-red-300">Error</h3>
          <span className="block sm:inline">{message}</span>
        </div>
      </div>
      <button onClick={onDismiss} className="text-red-400 hover:text-red-200 transition-colors">
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};

export default ErrorBanner;
