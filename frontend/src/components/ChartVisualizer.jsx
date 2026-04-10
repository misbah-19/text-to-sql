import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChart as BarChartIcon } from 'lucide-react';

const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#14b8a6', '#f59e0b', '#ef4444'];

const ChartVisualizer = ({ columns, rows }) => {
  const chartData = useMemo(() => {
    if (!columns || !rows || rows.length === 0) return null;

    let stringColIdx = -1;
    let numColIdx = -1;

    const firstRow = rows[0];

    columns.forEach((col, idx) => {
      const val = firstRow[idx];
      if (typeof val === 'number') {
        if (numColIdx === -1 && col !== 'id' && !col.endsWith('_id')) {
          numColIdx = idx;
        }
      } else if (typeof val === 'string') {
        if (stringColIdx === -1) {
          stringColIdx = idx;
        }
      }
    });

    if (numColIdx === -1) {
      numColIdx = columns.findIndex((_, idx) => typeof firstRow[idx] === 'number');
    }

    if (stringColIdx !== -1 && numColIdx !== -1) {
      return {
        data: rows.map(r => ({
          name: String(r[stringColIdx]),
          value: Number(r[numColIdx])
        })),
        xKey: columns[stringColIdx],
        yKey: columns[numColIdx]
      };
    }
    
    return null;
  }, [columns, rows]);

  if (!chartData) return null;

  return (
    <div className="bg-darkPanel border border-darkBorder rounded-xl overflow-hidden shadow-xl mt-6 p-4">
      <div className="mb-4 flex items-center">
        <BarChartIcon className="w-5 h-5 text-primary mr-2" />
        <h3 className="font-semibold text-gray-200">
          Data Visualization ({chartData.yKey} by {chartData.xKey})
        </h3>
      </div>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData.data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2d3d" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#9ca3af" 
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="#9ca3af" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => val.toLocaleString()}
            />
            <Tooltip 
              cursor={{fill: 'rgba(255,255,255,0.05)'}}
              contentStyle={{ backgroundColor: '#1a1d2d', borderColor: '#2a2d3d', color: '#e5e7eb', borderRadius: '8px' }}
              itemStyle={{ color: '#a855f7' }}
            />
            <Bar dataKey="value" name={chartData.yKey} fill="#6366f1" radius={[4, 4, 0, 0]}>
              {chartData.data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartVisualizer;
