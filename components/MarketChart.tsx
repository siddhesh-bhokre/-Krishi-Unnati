import React from 'react';

interface ChartData {
  label: string;
  value: number;
}

interface MarketChartProps {
  data: ChartData[];
  title: string;
  yAxisLabel: string;
}

export const MarketChart: React.FC<MarketChartProps> = ({ data, title, yAxisLabel }) => {
  const maxValue = Math.max(...data.map(d => d.value), 0) * 1.1; // Add 10% padding to max value
  const chartHeight = 250; 

  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
      <h3 className="text-xl font-bold mb-1 text-gray-800">{title}</h3>
      <p className="text-sm text-gray-500 mb-6">{yAxisLabel}</p>
      
      <div className="flex items-end justify-around" style={{ height: `${chartHeight}px` }}>
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center w-1/5 group h-full justify-end">
            <div className="text-xs font-bold text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-1">
                ₹{item.value}
            </div>
            <div 
              className="w-1/2 bg-[var(--primary)]/30 hover:bg-[var(--primary)] transition-all duration-300 rounded-t-md"
              style={{ height: `${(item.value / maxValue) * 100}%` }}
              title={`₹${item.value}`}
            />
            <div className="mt-2 text-xs font-medium text-gray-600 text-center border-t border-gray-300 w-full pt-2">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};