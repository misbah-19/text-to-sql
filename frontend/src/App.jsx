import React, { useState, useEffect } from 'react';
import { Database, Sparkles } from 'lucide-react';
import QueryInput from './components/QueryInput';
import SQLDisplay from './components/SQLDisplay';
import ResultsTable from './components/ResultsTable';
import ChartVisualizer from './components/ChartVisualizer';
import QueryHistory from './components/QueryHistory';
import ErrorBanner from './components/ErrorBanner';
import SQLChatbot from './components/SQLChatbot';
import { runQuery, fetchSchema } from './api/queryApi';

function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [schema, setSchema] = useState({});
  const [isConnecting, setIsConnecting] = useState(true);

  useEffect(() => {
    const loadSchema = async () => {
      try {
        setIsConnecting(true);
        const data = await fetchSchema();
        setSchema(data || {});
      } catch (err) {
        console.error("Schema fetch error:", err);
        setSchema({});
      } finally {
        setIsConnecting(false);
      }
    };
    loadSchema();
    
    // Load history from local storage
    const savedHistory = localStorage.getItem('text-to-sql-history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
  }, []);

  const handleRunQuery = async (text, useLlm) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await runQuery(text, useLlm);
      
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
        
        // Update history
        const newHistoryItem = { text, useLlm, timestamp: new Date().toISOString() };
        const updatedHistory = [
          newHistoryItem,
          ...history.filter(h => h.text !== text)
        ].slice(0, 20); // Keep last 20
        
        setHistory(updatedHistory);
        localStorage.setItem('text-to-sql-history', JSON.stringify(updatedHistory));
      }
    } catch (err) {
      setError(err.message || 'An unexpected error occurred while running the query.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('text-to-sql-history');
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Header */}
      <header className="border-b border-darkBorder bg-darkBg sticky top-0 z-10 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-3 sm:py-0 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 whitespace-nowrap">
              Text-to-SQL
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Schema Pills */}
        {isConnecting ? (
          <div className="mb-8 flex items-center text-gray-400 text-sm">
            <div className="w-4 h-4 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin mr-2"></div>
            Connecting to backend...
          </div>
        ) : Object.keys(schema).length > 0 && (
          <div className="mb-8">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center">
              <Database className="w-3.5 h-3.5 mr-1" />
              Available Database Tables
            </h2>
            <div className="flex flex-wrap gap-2">
              {Object.keys(schema).map(tableName => (
                <div key={tableName} className="bg-darkPanel border border-darkBorder px-3 py-1.5 rounded-md text-sm text-gray-300 shadow-sm flex items-center">
                  <span className="font-medium text-primary mr-2">{tableName}</span>
                  <span className="text-gray-500 text-xs">({schema[tableName].length} cols)</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            <ErrorBanner message={error} onDismiss={() => setError(null)} />
            
            <QueryInput onRunQuery={handleRunQuery} isLoading={isLoading} />
            
            {result && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <SQLDisplay 
                  sql={result.sql} 
                  explanation={result.explanation} 
                />
                <ResultsTable 
                  columns={result.columns} 
                  rows={result.rows} 
                  rowCount={result.row_count} 
                />
                <ChartVisualizer
                  columns={result.columns}
                  rows={result.rows}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <QueryHistory 
              history={history} 
              onSelectQuery={(text, useLlm) => handleRunQuery(text, useLlm)} 
              onClearHistory={handleClearHistory}
            />
          </div>
        </div>
        <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
          <div className="pointer-events-auto">
            <a
              href="https://text-to-sql-ou77.onrender.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gray-800 hover:bg-indigo-600 text-gray-300 hover:text-white text-xs px-3 py-1.5 rounded-full shadow-lg transition-all border border-gray-700 opacity-70 hover:opacity-100"
            >
              📊 API Docs
            </a>
          </div>
        </div>
      </main>
      <SQLChatbot />
    </div>
  );
}

export default App;
