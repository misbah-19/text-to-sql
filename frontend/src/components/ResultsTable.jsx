import React from 'react';
import { Table, Download } from 'lucide-react';

const ResultsTable = ({ columns, rows, rowCount }) => {
  if (!columns || columns.length === 0) return null;

  const handleExportCSV = () => {
    const escapeCSV = (val) => {
      if (val === null || val === undefined) return '';
      const str = String(val);
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const headerRow = columns.map(escapeCSV).join(',');
    const dataRows = rows.map(r => r.map(escapeCSV).join(','));
    const csvContent = [headerRow, ...dataRows].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `query_results_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-darkPanel border border-darkBorder rounded-xl overflow-hidden shadow-xl">
      <div className="px-6 py-4 border-b border-darkBorder bg-darkPanel/80 flex justify-between items-center">
        <h3 className="font-semibold text-gray-200 flex items-center">
          <Table className="w-4 h-4 mr-2 text-primary" />
          Query Results
        </h3>
        <div className="flex items-center space-x-2 sm:space-x-3 mt-2 sm:mt-0">
          <span className="text-[10px] sm:text-xs px-2 sm:px-2.5 py-1 rounded-full bg-darkBg text-gray-400 border border-darkBorder whitespace-nowrap">
            {rowCount} row{rowCount !== 1 ? 's' : ''}
          </span>
          <button 
            onClick={handleExportCSV}
            className="flex items-center text-[10px] sm:text-xs px-2 sm:px-3 py-1.5 rounded-lg bg-darkBg hover:bg-darkBorder border border-darkBorder text-gray-300 transition-colors whitespace-nowrap"
          >
            <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1 sm:mr-1.5" />
            Export
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto scrollbar-thin max-h-[500px]">
        {rows.length > 0 ? (
          <table className="w-full text-sm text-left">
            <thead className="text-[10px] sm:text-xs text-gray-400 uppercase bg-darkBg sticky top-0 border-b border-darkBorder shadow-sm">
              <tr>
                {columns.map((col, index) => (
                  <th key={index} scope="col" className="px-4 sm:px-6 py-3 font-medium tracking-wider">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-darkBorder">
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="hover:bg-darkBg/50 transition-colors">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-gray-300 text-[11px] sm:text-sm">
                      {cell !== null ? String(cell) : <span className="text-gray-600 italic">NULL</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <Table className="w-12 h-12 mb-3 text-darkBorder" />
            <p className="text-sm">No rows returned by this query.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsTable;
